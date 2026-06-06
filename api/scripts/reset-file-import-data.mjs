import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

import knexFactory from 'knex';
import { config as loadEnv } from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const apiRoot = path.resolve(__dirname, '..');
const storageRoot = path.join(apiRoot, 'storage');

loadEnv({ path: path.join(apiRoot, '.env') });

const require = createRequire(import.meta.url);
const knexfile = require(path.join(apiRoot, 'knexfile.js'));
const db = knexFactory(knexfile.development);

const IMPORT_DELETE_ORDER = [
  'conflict_resolution',
  'import_error_log',
  'pending_variant',
  'pending_product_group',
  'data_conflict',
  'raw_data',
  'import_mapping',
  'import_batch'
];

const FILE_RELATED_DELETE_TABLES = new Set([
  'file_usage',
  'import_batch',
  ...IMPORT_DELETE_ORDER
]);

const CONFIGURED_STORAGE_ROOTS = [
  path.join(storageRoot, 'file-library'),
  path.join(storageRoot, 'files'),
  path.join(storageRoot, 'import-workbooks')
];

const CORE_PRESERVED_FILE_TABLES = new Set([
  'brand',
  'company_info',
  'page_content',
  'product_category',
  'product_group',
  'project',
  'service'
]);

const FILE_BLOCKER_DELETE_TABLES = new Set([
  'banner',
  'technical_document'
]);

const PRESERVED_MODULES = [
  'users',
  'roles',
  'permissions',
  'product categories',
  'brands',
  'product groups',
  'product variants',
  'website settings / company_info',
  'menus',
  'page contents',
  'redirects',
  'services',
  'projects',
  'contacts',
  'quotes'
];

async function main() {
  const confirm = process.argv.includes('--confirm');

  try {
    const plan = await buildResetPlan(db);

    printDryRun(plan);

    if (!confirm) {
      console.log('\nDry run only. Nothing was deleted.');
      console.log('Re-run with: node scripts/reset-file-import-data.mjs --confirm');
      return;
    }

    if (plan.blockingCoreReferences.length > 0 || plan.unexpectedBlockingReferences.length > 0) {
      console.error('\nCleanup aborted. Non-null file references still block file_metadata deletion.');
      printRows(
        'Blocking core preserved references',
        plan.blockingCoreReferences.map((item) => ({
          target: `${item.table_name}.${item.column_name}`,
          rows: item.row_count,
          reason: 'CORE PRESERVED NOT NULL foreign key'
        }))
      );
      printRows(
        'Unexpected blocking references',
        plan.unexpectedBlockingReferences.map((item) => ({
          target: `${item.table_name}.${item.column_name}`,
          rows: item.row_count,
          reason: 'UNEXPECTED NOT NULL foreign key'
        }))
      );
      process.exitCode = 1;
      return;
    }

    const result = await executeCleanup(db, plan);
    const postPlan = await buildResetPlan(db);

    console.log('\nConfirm cleanup completed.');
    printRows(
      'DB operations',
      result.dbOperations.map((item) => ({
        target: item.target,
        operation: item.operation,
        rows: item.rows
      }))
    );
    printRows(
      'Physical cleanup',
      result.physicalCleanup.map((item) => ({
        folder: item.folder,
        deleted_files: item.deletedFiles
      }))
    );
    printRows(
      'Post-cleanup counts',
      [
        ...postPlan.importCounts.map((item) => ({
          item: `${item.table} rows`,
          count: item.count
        })),
        ...postPlan.physicalCounts.map((item) => ({
          item: item.folder,
          count: item.file_count
        }))
      ]
    );
  } catch (error) {
    console.error('\nReset failed.');
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  } finally {
    await db.destroy();
  }
}

async function buildResetPlan(knex) {
  const importCounts = await countTables(knex, [
    'file_metadata',
    'file_usage',
    ...IMPORT_DELETE_ORDER
  ]);
  const fileReferenceColumns = await getFileReferenceColumns(knex);
  const referenceCounts = [];

  for (const column of fileReferenceColumns) {
    const rowCount = await countNonNullReferences(knex, column.table_name, column.column_name);
    referenceCounts.push({
      ...column,
      row_count: rowCount
    });
  }

  const nullableReferencesToClear = referenceCounts.filter(
    (item) =>
      item.is_nullable === 'YES' &&
      !FILE_RELATED_DELETE_TABLES.has(item.table_name) &&
      !FILE_BLOCKER_DELETE_TABLES.has(item.table_name) &&
      item.row_count > 0
  );

  const blockingRowDeletes = referenceCounts.filter(
    (item) =>
      FILE_BLOCKER_DELETE_TABLES.has(item.table_name) &&
      item.row_count > 0
  );

  const blockingCoreReferences = referenceCounts.filter(
    (item) =>
      item.is_nullable === 'NO' &&
      !FILE_RELATED_DELETE_TABLES.has(item.table_name) &&
      !FILE_BLOCKER_DELETE_TABLES.has(item.table_name) &&
      CORE_PRESERVED_FILE_TABLES.has(item.table_name) &&
      item.row_count > 0
  );

  const unexpectedBlockingReferences = referenceCounts.filter(
    (item) =>
      item.row_count > 0 &&
      !FILE_RELATED_DELETE_TABLES.has(item.table_name) &&
      !FILE_BLOCKER_DELETE_TABLES.has(item.table_name) &&
      !(
        item.is_nullable === 'YES' &&
        !FILE_BLOCKER_DELETE_TABLES.has(item.table_name)
      ) &&
      !CORE_PRESERVED_FILE_TABLES.has(item.table_name)
  );

  const managedStorageRoots = await collectManagedStorageRoots(knex);
  const physicalCounts = [];
  for (const folder of managedStorageRoots) {
    physicalCounts.push({
      folder,
      file_count: await countManagedFiles(folder)
    });
  }

  const externalLocalPaths = await knex('file_metadata')
    .select('stored_path')
    .where({ storage_location: 'local' });
  const externalLocalPathCount = externalLocalPaths.filter((row) => {
    const storedPath = String(row.stored_path || '');
    if (!storedPath) return false;
    const resolved = path.resolve(storedPath);
    return !isWithinManagedStorage(resolved);
  }).length;

  return {
    importCounts,
    referenceCounts,
    nullableReferencesToClear,
    blockingRowDeletes,
    blockingCoreReferences,
    unexpectedBlockingReferences,
    physicalCounts,
    managedStorageRoots,
    externalLocalPathCount
  };
}

async function executeCleanup(knex, plan) {
  const dbOperations = [];

  await knex.transaction(async (trx) => {
    for (const item of plan.nullableReferencesToClear) {
      const rows = await trx(item.table_name)
        .whereNotNull(item.column_name)
        .update({ [item.column_name]: null });
      dbOperations.push({
        target: `${item.table_name}.${item.column_name}`,
        operation: 'NULLIFY',
        rows: toNumber(rows)
      });
    }

    for (const item of plan.blockingRowDeletes) {
      const rows = await trx(item.table_name).whereNotNull(item.column_name).delete();
      dbOperations.push({
        target: `${item.table_name}.${item.column_name}`,
        operation: 'DELETE BLOCKING ROWS',
        rows: toNumber(rows)
      });
    }

    for (const table of IMPORT_DELETE_ORDER) {
      const rows = await trx(table).delete();
      dbOperations.push({
        target: table,
        operation: 'DELETE',
        rows: toNumber(rows)
      });
    }

    const fileUsageRows = await trx('file_usage').delete();
    dbOperations.push({
      target: 'file_usage',
      operation: 'DELETE',
      rows: toNumber(fileUsageRows)
    });

    const fileMetadataRows = await trx('file_metadata').delete();
    dbOperations.push({
      target: 'file_metadata',
      operation: 'DELETE',
      rows: toNumber(fileMetadataRows)
    });
  });

  const physicalCleanup = [];
  for (const folder of plan.managedStorageRoots) {
    const deletedFiles = await deleteManagedFiles(folder);
    physicalCleanup.push({
      folder,
      deletedFiles
    });
  }

  return {
    dbOperations,
    physicalCleanup
  };
}

async function countTables(knex, tables) {
  const counts = [];
  for (const table of tables) {
    const row = await knex(table).count({ count: '*' }).first();
    counts.push({
      table,
      count: toNumber(row?.count)
    });
  }
  return counts;
}

async function getFileReferenceColumns(knex) {
  const result = await knex.raw(`
    select
      tc.table_name,
      kcu.column_name,
      c.is_nullable
    from information_schema.table_constraints tc
    join information_schema.key_column_usage kcu
      on tc.constraint_name = kcu.constraint_name
     and tc.table_schema = kcu.table_schema
    join information_schema.constraint_column_usage ccu
      on ccu.constraint_name = tc.constraint_name
     and ccu.table_schema = tc.table_schema
    join information_schema.columns c
      on c.table_schema = tc.table_schema
     and c.table_name = tc.table_name
     and c.column_name = kcu.column_name
    where tc.constraint_type = 'FOREIGN KEY'
      and tc.table_schema = 'public'
      and ccu.table_name = 'file_metadata'
      and ccu.column_name = 'id'
    order by tc.table_name, kcu.column_name
  `);

  return result.rows;
}

async function countNonNullReferences(knex, tableName, columnName) {
  const row = await knex(tableName).whereNotNull(columnName).count({ count: '*' }).first();
  return toNumber(row?.count);
}

async function collectManagedStorageRoots(knex) {
  const roots = new Set(CONFIGURED_STORAGE_ROOTS.map((folder) => path.resolve(folder)));
  const rows = await knex('file_metadata')
    .select('stored_path')
    .where({ storage_location: 'local' });

  for (const row of rows) {
    const storedPath = String(row.stored_path || '').trim();
    if (!storedPath) continue;
    const resolved = path.resolve(storedPath);
    const managedRoot = inferManagedStorageRoot(resolved);
    if (managedRoot) {
      roots.add(managedRoot);
    }
  }

  return [...roots].sort();
}

function inferManagedStorageRoot(resolvedPath) {
  const normalizedStorageRoot = path.resolve(storageRoot);
  if (!isWithinRoot(normalizedStorageRoot, resolvedPath)) {
    return null;
  }

  const relative = path.relative(normalizedStorageRoot, resolvedPath);
  const [firstSegment] = relative.split(path.sep);
  if (!firstSegment || firstSegment === '.' || firstSegment === '') {
    return normalizedStorageRoot;
  }

  return path.join(normalizedStorageRoot, firstSegment);
}

function isWithinManagedStorage(resolvedPath) {
  return isWithinRoot(path.resolve(storageRoot), resolvedPath);
}

function isWithinRoot(rootPath, targetPath) {
  const normalizedRoot = path.resolve(rootPath);
  const normalizedTarget = path.resolve(targetPath);
  return (
    normalizedTarget === normalizedRoot ||
    normalizedTarget.startsWith(`${normalizedRoot}${path.sep}`)
  );
}

async function countManagedFiles(rootFolder) {
  const resolvedRoot = path.resolve(rootFolder);
  if (!isWithinManagedStorage(resolvedRoot)) {
    throw new Error(`Refusing to inspect outside managed storage root: ${resolvedRoot}`);
  }
  return countFilesRecursive(resolvedRoot);
}

async function countFilesRecursive(rootFolder) {
  try {
    const entries = await fs.readdir(rootFolder, { withFileTypes: true });
    let total = 0;
    for (const entry of entries) {
      const target = path.join(rootFolder, entry.name);
      if (entry.isDirectory()) {
        total += await countFilesRecursive(target);
      } else if (entry.isFile()) {
        total += 1;
      }
    }
    return total;
  } catch (error) {
    if (isMissing(error)) return 0;
    throw error;
  }
}

async function deleteManagedFiles(rootFolder) {
  const resolvedRoot = path.resolve(rootFolder);
  if (!isWithinManagedStorage(resolvedRoot)) {
    throw new Error(`Refusing to delete outside managed storage root: ${resolvedRoot}`);
  }

  try {
    const entries = await fs.readdir(resolvedRoot, { withFileTypes: true });
    let deletedFiles = 0;

    for (const entry of entries) {
      const target = path.join(resolvedRoot, entry.name);
      if (!isWithinRoot(resolvedRoot, target)) {
        throw new Error(`Resolved delete target escaped root: ${target}`);
      }

      if (entry.isDirectory()) {
        await fs.rm(target, { recursive: true, force: true });
        continue;
      }

      if (entry.isFile()) {
        await fs.rm(target, { force: true });
        deletedFiles += 1;
      }
    }

    return deletedFiles;
  } catch (error) {
    if (isMissing(error)) return 0;
    throw error;
  }
}

function printDryRun(plan) {
  const summaryRows = [
    ...plan.importCounts.map((item) => ({
      item: `${item.table} rows`,
      action: item.count
    })),
    {
      item: 'nullable file references to clear',
      action: plan.nullableReferencesToClear.reduce((sum, item) => sum + item.row_count, 0)
    },
    {
      item: 'banner / technical_document rows to delete',
      action: plan.blockingRowDeletes.reduce((sum, item) => sum + item.row_count, 0)
    },
    {
      item: 'core preserved non-null blockers',
      action: plan.blockingCoreReferences.reduce((sum, item) => sum + item.row_count, 0)
    },
    {
      item: 'unexpected non-core blockers',
      action: plan.unexpectedBlockingReferences.reduce((sum, item) => sum + item.row_count, 0)
    },
    {
      item: 'external local paths not physically deleted',
      action: plan.externalLocalPathCount
    }
  ];

  printRows('Dry run summary', summaryRows);

  printRows(
    'Nullable file references to clear',
    plan.nullableReferencesToClear.map((item) => ({
      target: `${item.table_name}.${item.column_name}`,
      rows: item.row_count,
      action: 'SET NULL'
    }))
  );

  printRows(
    'Blocking rows to delete',
    plan.blockingRowDeletes.map((item) => ({
      target: `${item.table_name}.${item.column_name}`,
      rows: item.row_count,
      action: 'DELETE ROWS'
    }))
  );

  printRows(
    'Core preserved blockers',
    plan.blockingCoreReferences.map((item) => ({
      target: `${item.table_name}.${item.column_name}`,
      rows: item.row_count,
      action: 'BLOCKS CLEANUP'
    }))
  );

  printRows(
    'Unexpected blockers',
    plan.unexpectedBlockingReferences.map((item) => ({
      target: `${item.table_name}.${item.column_name}`,
      rows: item.row_count,
      action: 'BLOCKS CLEANUP'
    }))
  );

  printRows(
    'Physical files found',
    plan.physicalCounts.map((item) => ({
      folder: item.folder,
      files: item.file_count
    }))
  );
}

function printRows(title, rows) {
  console.log(`\n${title}`);
  if (!rows.length) {
    console.log('(none)');
    return;
  }
  console.table(rows);
}

function toNumber(value) {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function isMissing(error) {
  return Boolean(error && typeof error === 'object' && error.code === 'ENOENT');
}

await main();

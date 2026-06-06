import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, isAbsolute, basename } from 'node:path';

import * as JSZip from 'jszip';

import { validationError } from '../import-workspace.guardrails';
import type { ParsedWorkbookRow } from '../import-workspace.types';

const XLSX_MIME_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const XML_TAG_PREFIX_PATTERN = String.raw`(?:[A-Za-z_][\w.-]*:)?`;
const XML_ENTITY_PATTERN = /&(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi;
const RELATIONSHIP_PATTERN = new RegExp(
  `<${XML_TAG_PREFIX_PATTERN}Relationship\\b([^>]*)\\/?>`,
  'g'
);
const SHEET_PATTERN = new RegExp(`<${XML_TAG_PREFIX_PATTERN}sheet\\b([^>]*)\\/?>`, 'g');
const SHARED_STRING_ITEM_PATTERN = new RegExp(
  `<${XML_TAG_PREFIX_PATTERN}si\\b[^>]*>([\\s\\S]*?)<\\/${XML_TAG_PREFIX_PATTERN}si>`,
  'g'
);
const TEXT_RUN_PATTERN = new RegExp(
  `<${XML_TAG_PREFIX_PATTERN}t\\b[^>]*>([\\s\\S]*?)<\\/${XML_TAG_PREFIX_PATTERN}t>`,
  'g'
);
const ROW_PATTERN = new RegExp(
  `<${XML_TAG_PREFIX_PATTERN}row\\b([^>]*)>([\\s\\S]*?)<\\/${XML_TAG_PREFIX_PATTERN}row>`,
  'g'
);
const CELL_PATTERN = new RegExp(
  `<${XML_TAG_PREFIX_PATTERN}c\\b([^>]*)\\/>|<${XML_TAG_PREFIX_PATTERN}c\\b([^>]*)>([\\s\\S]*?)<\\/${XML_TAG_PREFIX_PATTERN}c>`,
  'g'
);
const CELL_VALUE_PATTERN = new RegExp(
  `<${XML_TAG_PREFIX_PATTERN}v\\b[^>]*>([\\s\\S]*?)<\\/${XML_TAG_PREFIX_PATTERN}v>`
);

export interface NormalizedRowRange {
  start_row: number;
  end_row: number;
}

export interface ParsedWorkbook {
  source_file_name: string;
  file_size: number;
  mime_type: string;
  sheet_name: string | null;
  headers: string[];
  rows: ParsedWorkbookRow[];
  total_data_row_count: number;
  row_ranges_applied: NormalizedRowRange[];
}

export function normalizeRowRanges(value: unknown): NormalizedRowRange[] {
  if (typeof value === 'undefined' || value === null) return [];
  if (!Array.isArray(value) || value.length === 0) {
    throw validationError('row_ranges must be a non-empty array when provided.', { field: 'row_ranges' });
  }
  return value.map((range, index) => {
    if (!range || typeof range !== 'object') {
      throw validationError(`row_ranges[${index}] must be an object.`, { field: `row_ranges[${index}]` });
    }
    const record = range as Record<string, unknown>;
    const start = Number(record.start_row ?? record.from);
    const end = Number(record.end_row ?? record.to);
    if (!Number.isInteger(start) || start < 2) {
      throw validationError(`row_ranges[${index}].start_row must be an integer >= 2.`, { field: `row_ranges[${index}].start_row` });
    }
    if (!Number.isInteger(end) || end < 2 || end < start) {
      throw validationError(`row_ranges[${index}].end_row must be greater than or equal to start_row.`, { field: `row_ranges[${index}].end_row` });
    }
    return { start_row: start, end_row: end };
  });
}

export function parseRowRangesText(value: unknown): NormalizedRowRange[] {
  if (typeof value === 'undefined' || value === null) return [];
  if (typeof value !== 'string') {
    throw validationError('row_ranges must be a text value when sent with workbook upload.', {
      field: 'row_ranges'
    });
  }

  const normalized = value.trim();
  if (normalized === '') return [];

  const tokens = normalized
    .split(/[\r\n,;]+/)
    .map((token) => token.trim())
    .filter(Boolean);

  if (tokens.length === 0) return [];

  const parsedRanges = tokens.map((token, index) => {
    const match = /^(\d+)\s*-\s*(\d+)$/.exec(token);
    if (!match) {
      throw validationError(
        `row_ranges token "${token}" is invalid. Dùng định dạng 2-8 và mỗi dòng hoặc mỗi mục là một khoảng.`,
        { field: 'row_ranges', token, index }
      );
    }

    return {
      start_row: Number.parseInt(match[1], 10),
      end_row: Number.parseInt(match[2], 10)
    };
  });

  return normalizeRowRanges(parsedRanges);
}

export async function readWorkbookFixture(
  sourceWorkbookPath: string,
  rowRanges: NormalizedRowRange[],
  sheetName?: string | null
): Promise<ParsedWorkbook> {
  if (typeof sourceWorkbookPath !== 'string' || sourceWorkbookPath.trim() === '') {
    throw validationError('source_workbook_path is required.', { field: 'source_workbook_path' });
  }
  const normalizedPath = sourceWorkbookPath.trim();
  if (!isAbsolute(normalizedPath)) {
    throw validationError('source_workbook_path must be an absolute filesystem path.', { field: 'source_workbook_path' });
  }
  if (!existsSync(normalizedPath)) {
    throw validationError('source_workbook_path was not found.', { field: 'source_workbook_path' });
  }

  const extension = extname(normalizedPath).toLowerCase();
  if (extension !== '.json' && extension !== '.csv' && extension !== '.xlsx') {
    throw validationError('source_workbook_path must point to a .json, .csv, or supported .xlsx workbook.', { field: 'source_workbook_path' });
  }

  const fileSize = statSync(normalizedPath).size;
  if (extension === '.xlsx') {
    return parseXlsxWorkbook(normalizedPath, fileSize, rowRanges, sheetName ?? null);
  }

  const rows = extension === '.json' ? parseJsonRows(normalizedPath) : parseCsvRows(normalizedPath);
  const selectedRows = applyRowRanges(rows, rowRanges);
  return {
    source_file_name: basename(normalizedPath),
    file_size: fileSize,
    mime_type: extension === '.json' ? 'application/json' : 'text/csv',
    sheet_name: null,
    headers: rows.length > 0 ? Object.keys(rows[0].cells) : [],
    rows: selectedRows,
    total_data_row_count: rows.length,
    row_ranges_applied: rowRanges.length > 0 ? rowRanges : inferDefaultRanges(rows)
  };
}

async function parseXlsxWorkbook(
  path: string,
  fileSize: number,
  rowRanges: NormalizedRowRange[],
  requestedSheetName: string | null
): Promise<ParsedWorkbook> {
  let zip: JSZip;
  try {
    zip = await JSZip.loadAsync(readFileSync(path));
  } catch {
    throw validationError('source_workbook_path is not a readable .xlsx file.', { field: 'source_workbook_path' });
  }

  const workbookXml = await readZipText(zip, 'xl/workbook.xml');
  const workbookRelationshipsXml = await readZipText(zip, 'xl/_rels/workbook.xml.rels');
  const sharedStringsXml = zip.file('xl/sharedStrings.xml') ? await readZipText(zip, 'xl/sharedStrings.xml') : null;
  const sharedStrings = sharedStringsXml ? parseSharedStrings(sharedStringsXml) : [];
  const relationships = parseWorkbookRelationships(workbookRelationshipsXml);
  const workbookSheets = parseWorkbookSheets(workbookXml);
  const selectedSheet = resolveWorkbookSheet(workbookSheets, requestedSheetName);
  if (!selectedSheet) {
    throw validationError('source_workbook_path does not contain any worksheet.', {
      field: 'source_workbook_path'
    });
  }
  const worksheetTarget = relationships.get(selectedSheet.relationship_id);
  if (!worksheetTarget) throw validationError('primary worksheet is missing a readable workbook relationship.', { field: 'source_workbook_path' });

  const worksheetXml = await readZipText(zip, worksheetTarget);
  const parsedRows = parseWorksheetRows(worksheetXml, sharedStrings);
  const headerRow = parsedRows.find((row) => row.row_number === 1);
  if (!headerRow || headerRow.cells.size === 0) {
    throw validationError('source_workbook_path is missing a usable header row at row 1.', { field: 'source_workbook_path' });
  }

  const headerColumns = Array.from(headerRow.cells.keys()).sort((left, right) => columnLettersToNumber(left) - columnLettersToNumber(right));
  const headers = headerColumns.map((columnLetter) => (headerRow.cells.get(columnLetter) ?? '').trim()).filter((value) => value !== '');
  if (headers.length === 0) {
    throw validationError('source_workbook_path header row does not contain any usable column names.', { field: 'source_workbook_path' });
  }

  const nonBlankDataRows = parsedRows.filter((row) => {
    if (row.row_number <= 1) return false;
    return headerColumns.some((columnLetter) => {
      const value = row.cells.get(columnLetter);
      return typeof value === 'string' && value.trim() !== '';
    });
  });
  const maximumRowNumber = nonBlankDataRows.reduce((currentMaximum, row) => Math.max(currentMaximum, row.row_number), 1);
  const rowRangesApplied = rowRanges.length > 0 ? rowRanges : maximumRowNumber >= 2 ? [{ start_row: 2, end_row: maximumRowNumber }] : [];
  const rows = nonBlankDataRows
    .filter((row) => rowRangesApplied.some((range) => row.row_number >= range.start_row && row.row_number <= range.end_row))
    .map<ParsedWorkbookRow>((row) => ({
      source_row_number: row.row_number,
      cells: Object.fromEntries(
        headers.map((header, index) => {
          const value = row.cells.get(headerColumns[index]);
          return [header, typeof value === 'string' && value.trim() === '' ? null : value ?? null];
        })
      )
    }))
    .filter((row, index, allRows) => allRows.findIndex((candidate) => candidate.source_row_number === row.source_row_number) === index);

  if (rows.length === 0) {
    throw validationError('selected workbook subset does not contain any usable data rows.', { field: 'source_workbook_path' });
  }

  return {
    source_file_name: basename(path),
    file_size: fileSize,
    mime_type: XLSX_MIME_TYPE,
    sheet_name: selectedSheet.name,
    headers,
    rows,
    total_data_row_count: nonBlankDataRows.length,
    row_ranges_applied: rowRangesApplied
  };
}

function parseJsonRows(path: string): ParsedWorkbookRow[] {
  const parsed = JSON.parse(readFileSync(path, 'utf8')) as unknown;
  const rows = Array.isArray(parsed) ? parsed : Array.isArray((parsed as { rows?: unknown }).rows) ? (parsed as { rows: unknown[] }).rows : null;
  if (!rows) throw validationError('JSON import fixture must be an array or an object with rows array.', { field: 'source_workbook_path' });
  return rows.map((row, index) => ({
    source_row_number: index + 2,
    cells: normalizeCells(row)
  }));
}

function parseCsvRows(path: string): ParsedWorkbookRow[] {
  const records = parseCsvRecords(readFileSync(path, 'utf8')).filter((record) =>
    record.some((cell) => cell.trim() !== '')
  );
  if (records.length < 2) return [];

  const headers = records[0].map((header, index) =>
    index === 0 ? stripUtf8Bom(header).trim() : header.trim()
  );

  return records
    .slice(1)
    .map((values, index) => {
      const cells: Record<string, string | null> = {};
      headers.forEach((header, columnIndex) => {
        if (header === '') {
          return;
        }
        const value = values[columnIndex] ?? '';
        cells[header] = value.trim() === '' ? null : value.trim();
      });
      return { source_row_number: index + 2, cells };
    })
    .filter((row) =>
      Object.values(row.cells).some(
        (value): value is string => typeof value === 'string' && value.trim() !== ''
      )
    );
}

function normalizeCells(row: unknown): Record<string, string | null> {
  if (!row || typeof row !== 'object' || Array.isArray(row)) {
    throw validationError('Each import fixture row must be an object.', { field: 'source_workbook_path' });
  }
  const cells: Record<string, string | null> = {};
  for (const [key, value] of Object.entries(row as Record<string, unknown>)) {
    cells[key] = value === null || typeof value === 'undefined' || String(value).trim() === '' ? null : String(value).trim();
  }
  return cells;
}

function parseCsvRecords(text: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];

    if (inQuotes) {
      if (character === '"') {
        if (text[index + 1] === '"') {
          currentCell += '"';
          index += 1;
          continue;
        }

        inQuotes = false;
        continue;
      }

      currentCell += character;
      continue;
    }

    if (character === '"') {
      inQuotes = true;
      continue;
    }

    if (character === ',') {
      currentRow.push(currentCell);
      currentCell = '';
      continue;
    }

    if (character === '\r') {
      if (text[index + 1] === '\n') {
        index += 1;
      }
      currentRow.push(currentCell);
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
      continue;
    }

    if (character === '\n') {
      currentRow.push(currentCell);
      rows.push(currentRow);
      currentRow = [];
      currentCell = '';
      continue;
    }

    currentCell += character;
  }

  currentRow.push(currentCell);
  rows.push(currentRow);

  return rows;
}

function stripUtf8Bom(value: string): string {
  return value.replace(/^\uFEFF/, '');
}

function applyRowRanges(rows: ParsedWorkbookRow[], ranges: NormalizedRowRange[]): ParsedWorkbookRow[] {
  if (ranges.length === 0) return rows;
  return rows.filter((row) => ranges.some((range) => row.source_row_number >= range.start_row && row.source_row_number <= range.end_row));
}

function inferDefaultRanges(rows: ParsedWorkbookRow[]): NormalizedRowRange[] {
  if (rows.length === 0) return [];
  return [{ start_row: rows[0].source_row_number, end_row: rows[rows.length - 1].source_row_number }];
}

function decodeXmlText(value: string): string {
  return value.replace(XML_ENTITY_PATTERN, (match, entity) => {
    switch (entity.toLowerCase()) {
      case 'amp':
        return '&';
      case 'lt':
        return '<';
      case 'gt':
        return '>';
      case 'quot':
        return '"';
      case 'apos':
        return "'";
      default:
        break;
    }
    if (entity.startsWith('#x') || entity.startsWith('#X')) return String.fromCodePoint(Number.parseInt(entity.slice(2), 16));
    if (entity.startsWith('#')) return String.fromCodePoint(Number.parseInt(entity.slice(1), 10));
    return match;
  });
}

function resolveWorkbookSheet(
  sheets: Array<{ name: string; relationship_id: string }>,
  requestedSheetName: string | null
): { name: string; relationship_id: string } | null {
  if (sheets.length === 0) {
    return null;
  }

  const normalizedRequestedName = requestedSheetName?.trim() ?? '';
  if (normalizedRequestedName === '') {
    return sheets[0];
  }

  const exactMatch = sheets.find((sheet) => sheet.name === normalizedRequestedName);
  if (exactMatch) {
    return exactMatch;
  }

  const caseInsensitiveMatch = sheets.find(
    (sheet) => sheet.name.trim().toLowerCase() === normalizedRequestedName.toLowerCase()
  );
  if (caseInsensitiveMatch) {
    return caseInsensitiveMatch;
  }

  throw validationError(`Worksheet "${normalizedRequestedName}" was not found in workbook.`, {
    field: 'source_workbook_path',
    sheet_name: normalizedRequestedName
  });
}

function extractAttribute(attributes: string, attributeName: string): string | null {
  const match = attributes.match(new RegExp(`\\b${attributeName}="([^"]*)"`, 'i'));
  return match?.[1] ?? null;
}

function normalizeWorksheetTarget(target: string): string {
  const trimmedTarget = target.replace(/^\/+/, '').replace(/\\/g, '/');
  if (trimmedTarget.startsWith('xl/')) return trimmedTarget;
  return `xl/${trimmedTarget.replace(/^xl\//, '')}`;
}

function extractTextRuns(xmlFragment: string): string {
  return Array.from(xmlFragment.matchAll(TEXT_RUN_PATTERN), (match) => decodeXmlText(match[1])).join('');
}

function columnLettersToNumber(value: string): number {
  return value.toUpperCase().split('').reduce((total, character) => total * 26 + (character.charCodeAt(0) - 64), 0);
}

async function readZipText(zip: JSZip, filePath: string): Promise<string> {
  const file = zip.file(filePath);
  if (!file) throw validationError(`workbook is missing required zip entry "${filePath}".`, { field: 'source_workbook_path' });
  return file.async('text');
}

function parseSharedStrings(xml: string): string[] {
  return Array.from(xml.matchAll(SHARED_STRING_ITEM_PATTERN), (match) => extractTextRuns(match[1]));
}

function parseWorkbookRelationships(xml: string): Map<string, string> {
  const relationships = new Map<string, string>();
  for (const match of xml.matchAll(RELATIONSHIP_PATTERN)) {
    const attributes = match[1] ?? '';
    const id = extractAttribute(attributes, 'Id');
    const target = extractAttribute(attributes, 'Target');
    if (id && target) relationships.set(id, normalizeWorksheetTarget(target));
  }
  return relationships;
}

function parseWorkbookSheets(xml: string): Array<{ name: string; relationship_id: string }> {
  return Array.from(xml.matchAll(SHEET_PATTERN), (match) => {
    const attributes = match[1] ?? '';
    return {
      name: decodeXmlText(extractAttribute(attributes, 'name') ?? ''),
      relationship_id: extractAttribute(attributes, 'r:id') ?? extractAttribute(attributes, 'relationships:id') ?? extractAttribute(attributes, 'id') ?? ''
    };
  }).filter((sheet) => sheet.name && sheet.relationship_id);
}

function parseCellValue(attributes: string, cellBody: string, sharedStrings: string[]): string | null {
  const cellType = extractAttribute(attributes, 't');
  if (cellType === 'inlineStr') return extractTextRuns(cellBody);
  const valueMatch = cellBody.match(CELL_VALUE_PATTERN);
  if (!valueMatch) return null;
  const rawValue = decodeXmlText(valueMatch[1]);
  if (cellType === 's') {
    const sharedStringIndex = Number.parseInt(rawValue, 10);
    return Number.isInteger(sharedStringIndex) ? sharedStrings[sharedStringIndex] ?? null : null;
  }
  return rawValue;
}

function parseWorksheetRows(xml: string, sharedStrings: string[]): Array<{ row_number: number; cells: Map<string, string | null> }> {
  return Array.from(xml.matchAll(ROW_PATTERN), (rowMatch) => {
    const attributes = rowMatch[1] ?? '';
    const rowBody = rowMatch[2] ?? '';
    const rowNumber = Number.parseInt(extractAttribute(attributes, 'r') ?? '', 10);
    const cells = new Map<string, string | null>();
    for (const cellMatch of rowBody.matchAll(CELL_PATTERN)) {
      const cellAttributes = cellMatch[1] ?? cellMatch[2] ?? '';
      const cellBody = cellMatch[3] ?? '';
      const cellReference = extractAttribute(cellAttributes, 'r');
      if (!cellReference) continue;
      cells.set(cellReference.replace(/[0-9]/g, ''), parseCellValue(cellAttributes, cellBody, sharedStrings));
    }
    return { row_number: rowNumber, cells };
  }).filter((row) => Number.isInteger(row.row_number) && row.row_number > 0);
}

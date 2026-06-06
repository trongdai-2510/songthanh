# API Contract â€” Current Snapshot

## 1. Route inventory

Current observation:

- Custom admin routes are exposed from legacy `cms/src` and the standalone `api/src` runtime.
- `api/src/modules/public` now exposes the confirmed public content surface under `/public`.
- `cms/src/api` and `cms/src/extensions` still contain only `.gitkeep`, so no Strapi auto-generated content-type routes can be confirmed from legacy repo code.

### 1.0 Banner

```txt
[GET] /song-thanh/banners
  domain      : banner
  surface     : admin
  controller  : cms/src/banner-admin-integration/controller.ts + listBanners
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/banners
  domain      : banner
  surface     : admin
  controller  : cms/src/banner-admin-integration/controller.ts + createBanner
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/banners/:id
  domain      : banner
  surface     : admin
  controller  : cms/src/banner-admin-integration/controller.ts + getBannerDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready

[PUT] /song-thanh/banners/:id
  domain      : banner
  surface     : admin
  controller  : cms/src/banner-admin-integration/controller.ts + updateBanner
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/banners/:id/archive
  domain      : banner
  surface     : admin
  controller  : cms/src/banner-admin-integration/controller.ts + archiveBanner
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/banners/:id/restore
  domain      : banner
  surface     : admin
  controller  : cms/src/banner-admin-integration/controller.ts + restoreBanner
  auth        : authenticated
  rbac        : enforced
  status      : ready
```

### 1.0.1 Redirect Manager

```txt
[GET] /song-thanh/redirects
  domain      : redirect_rule
  surface     : admin
  controller  : cms/src/redirect-admin-integration/controller.ts + listRedirects
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/redirects
  domain      : redirect_rule
  surface     : admin
  controller  : cms/src/redirect-admin-integration/controller.ts + createRedirect
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/redirects/:id
  domain      : redirect_rule
  surface     : admin
  controller  : cms/src/redirect-admin-integration/controller.ts + getRedirectDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready

[PUT] /song-thanh/redirects/:id
  domain      : redirect_rule
  surface     : admin
  controller  : cms/src/redirect-admin-integration/controller.ts + updateRedirect
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/redirects/:id/archive
  domain      : redirect_rule
  surface     : admin
  controller  : cms/src/redirect-admin-integration/controller.ts + archiveRedirect
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/redirects/:id/restore
  domain      : redirect_rule
  surface     : admin
  controller  : cms/src/redirect-admin-integration/controller.ts + restoreRedirect
  auth        : authenticated
  rbac        : enforced
  status      : ready
```

### 1.0.2 Audit Log

```txt
[GET] /song-thanh/audit-logs
  domain      : audit_log
  surface     : admin
  controller  : cms/src/audit-log-admin-integration/controller.ts + listAuditLogs
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/audit-logs/:id
  domain      : audit_log
  surface     : admin
  controller  : cms/src/audit-log-admin-integration/controller.ts + getAuditLogDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
```

### 1.1 Service

```txt
[GET] /song-thanh/services
  domain      : service
  surface     : admin
  controller  : cms/src/service-admin-integration/controller.ts + listServices
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/services/:id
  domain      : service
  surface     : admin
  controller  : cms/src/service-admin-integration/controller.ts + getServiceDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/services
  domain      : service
  surface     : admin
  controller  : cms/src/service-admin-integration/controller.ts + createService
  auth        : authenticated
  rbac        : enforced
  status      : ready

[PUT] /song-thanh/services/:id
  domain      : service
  surface     : admin
  controller  : cms/src/service-admin-integration/controller.ts + updateService
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/services/:id/archive
  domain      : service
  surface     : admin
  controller  : cms/src/service-admin-integration/controller.ts + archiveService
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/services/:id/restore
  domain      : service
  surface     : admin
  controller  : cms/src/service-admin-integration/controller.ts + restoreService
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/services/:id/product-groups
  domain      : service
  surface     : admin
  controller  : cms/src/service-admin-integration/controller.ts + attachProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready

[DELETE] /song-thanh/services/:id/product-groups/:productGroupId
  domain      : service
  surface     : admin
  controller  : cms/src/service-admin-integration/controller.ts + detachProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/services/:id/product-groups/:productGroupId/restore
  domain      : service
  surface     : admin
  controller  : cms/src/service-admin-integration/controller.ts + restoreProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready
```

### 1.2 Project

```txt
[GET] /song-thanh/projects
  domain      : project
  surface     : admin
  controller  : cms/src/project-admin-integration/controller.ts + listProjects
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/projects/:id
  domain      : project
  surface     : admin
  controller  : cms/src/project-admin-integration/controller.ts + getProjectDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/projects
  domain      : project
  surface     : admin
  controller  : cms/src/project-admin-integration/controller.ts + createProject
  auth        : authenticated
  rbac        : enforced
  status      : ready

[PUT] /song-thanh/projects/:id
  domain      : project
  surface     : admin
  controller  : cms/src/project-admin-integration/controller.ts + updateProject
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/projects/:id/archive
  domain      : project
  surface     : admin
  controller  : cms/src/project-admin-integration/controller.ts + archiveProject
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/projects/:id/restore
  domain      : project
  surface     : admin
  controller  : cms/src/project-admin-integration/controller.ts + restoreProject
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/projects/:id/product-groups
  domain      : project
  surface     : admin
  controller  : cms/src/project-admin-integration/controller.ts + attachProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready

[DELETE] /song-thanh/projects/:id/product-groups/:productGroupId
  domain      : project
  surface     : admin
  controller  : cms/src/project-admin-integration/controller.ts + detachProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/projects/:id/product-groups/:productGroupId/restore
  domain      : project
  surface     : admin
  controller  : cms/src/project-admin-integration/controller.ts + restoreProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/projects/:id/gallery
  domain      : project_gallery
  surface     : admin
  controller  : api/src/modules/project/project.controller.ts + listGalleryImages
  auth        : authenticated
  rbac        : enforced (project_gallery.read)
  request     : `?deleted_scope=active|deleted|all` (default active)
  response    : `{ items: ProjectGalleryItem[] }` — each item includes `id, project_id, file_id, alt_text, sort_order, file (PublicFileSummary), created_at, updated_at, deleted_at`
  status      : ready

[POST] /song-thanh/projects/:id/gallery
  domain      : project_gallery
  surface     : admin
  controller  : api/src/modules/project/project.controller.ts + attachGalleryImage
  auth        : authenticated
  rbac        : enforced (project_gallery.create)
  request     : `{ file_id: uuid, alt_text?: string<=255, sort_order?: integer>=0 }`
  side-effects: inserts project_gallery row; syncs file_usage (entity_type='project_gallery', field_name='file_id'); validates file mime starts with image/
  response    : `ProjectGalleryItem`
  status      : ready

[PUT] /song-thanh/projects/:id/gallery/:galleryId
  domain      : project_gallery
  surface     : admin
  controller  : api/src/modules/project/project.controller.ts + updateGalleryImage
  auth        : authenticated
  rbac        : enforced (project_gallery.update)
  request     : `{ alt_text?: string<=255, sort_order?: integer>=0 }`
  response    : `ProjectGalleryItem`
  status      : ready

[DELETE] /song-thanh/projects/:id/gallery/:galleryId
  domain      : project_gallery
  surface     : admin
  controller  : api/src/modules/project/project.controller.ts + archiveGalleryImage
  auth        : authenticated
  rbac        : enforced (project_gallery.archive)
  side-effects: sets deleted_at on gallery row; soft-deletes matching file_usage row; refreshes file_metadata.is_orphan
  response    : `ProjectGalleryItem` (archived state)
  status      : ready

[POST] /song-thanh/projects/:id/gallery/:galleryId/restore
  domain      : project_gallery
  surface     : admin
  controller  : api/src/modules/project/project.controller.ts + restoreGalleryImage
  auth        : authenticated
  rbac        : enforced (project_gallery.restore)
  side-effects: clears deleted_at; restores file_usage row; refreshes file_metadata.is_orphan
  response    : `ProjectGalleryItem` (active state)
  status      : ready

[POST] /song-thanh/projects/:id/gallery/reorder
  domain      : project_gallery
  surface     : admin
  controller  : api/src/modules/project/project.controller.ts + reorderGalleryImages
  auth        : authenticated
  rbac        : enforced (project_gallery.update)
  request     : `{ items: [{ id: uuid, sort_order: integer>=0 }, ...] }`
  side-effects: batch update sort_order in single transaction; ignores items already deleted
  response    : `{ items: ProjectGalleryItem[] }` (active items after reorder)
  status      : ready
```

### 1.3 Import

```txt
[POST] /song-thanh/import-batches/upload
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + uploadImportBatch
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/import-batches/intake
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + intakeImportBatch
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/import-batches
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + listImportBatches
  auth        : authenticated
  rbac        : enforced
  status      : ready
  query       : q?, status?, deleted_scope? (active|deleted|all), created_from?, created_to?, page?, page_size?

[GET] /song-thanh/import-batches/:id
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + getImportBatchDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/import-batches/:id/confirm-mapping
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + confirmImportBatchMapping
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/import-batches/:id/taxonomy-baseline-bootstrap
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + bootstrapTaxonomyBaseline
  auth        : authenticated
  rbac        : enforced
  permission  : admin::song-thanh.import.taxonomy-bootstrap
  status      : ready

[GET] /song-thanh/import-batches/:id/pending-product-groups
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + listPendingProductGroups
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/import-batches/:id/pending-variants
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + listPendingVariants
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/import-batches/:id/conflicts
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + listConflicts
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/import-conflicts/:id/resolve
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + resolveConflict
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/import-batches/:id/review-transition
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + reviewTransition
  auth        : authenticated
  rbac        : enforced
  status      : ready

[GET] /song-thanh/import-batches/:id/readiness
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + getImportBatchReadiness
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/import-batches/:id/apply
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + applyImportBatch
  auth        : authenticated
  rbac        : enforced
  status      : ready

[POST] /song-thanh/import-batches/:id/archive
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + archiveImportBatch
  auth        : authenticated
  rbac        : enforced
  permission  : import.review
  status      : ready
  notes       : Soft-hides one applied or cancelled import batch from the default working list by setting `deleted_at`; preserves audit/import history and does not remove applied product data.

[POST] /song-thanh/import-batches/:id/restore
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + restoreImportBatch
  auth        : authenticated
  rbac        : enforced
  permission  : import.review
  status      : ready
  notes       : Restores one archived import batch back into the default working list by clearing `deleted_at`.

[DELETE] /song-thanh/import-batches/:id
  domain      : import
  surface     : admin
  controller  : api/src/modules/import-workspace/import-workspace.controller.ts + deleteImportBatch
  auth        : authenticated
  rbac        : enforced
  permission  : import.review
  status      : ready
  notes       : Hard-deletes one non-applied import batch plus child staging/conflict/mapping rows; also deletes the uploaded source workbook metadata and stored file when no other batch still references it.
```

### 1.4 File

```txt
[GET] /song-thanh/files
  domain      : file
  surface     : admin
  controller  : cms/src/file-admin-integration/controller.ts + listFiles
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.read
  query       : q?, page?, page_size?, deleted_scope? (active|deleted|all), is_orphan? (true|false), storage_location? (local|r2|other), entity_type?, entity_id?, usage_group?
  response    : { items: file_metadata list rows with active_usage_count, pagination, filters }

[GET] /song-thanh/files/usage-records
  domain      : file
  surface     : admin
  controller  : api/src/modules/file/file.controller.ts + listUsageRecords
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.read
  query       : q?, page?, page_size?, entity_type?, usage_group?
  response    : { items: grouped file usage records, pagination, filters }

[GET] /song-thanh/files/:id
  domain      : file
  surface     : admin
  controller  : cms/src/file-admin-integration/controller.ts + getFileDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.read
  response    : { file, usage_counts: { active, deleted } }

[GET] /song-thanh/files/:id/preview
  domain      : file
  surface     : admin
  controller  : api/src/modules/file/file.controller.ts + getFilePreview
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.read
  response    : binary image stream for registered image files in allowed admin storage

[GET] /song-thanh/files/:id/download
  domain      : file
  surface     : admin
  controller  : api/src/modules/file/file.controller.ts + downloadFile
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.read
  response    : binary attachment stream for active local files in allowed admin storage (`file-library`, plus `import-workbooks` for `purpose=import_file`)

[GET] /song-thanh/files/:id/usages
  domain      : file
  surface     : admin
  controller  : cms/src/file-admin-integration/controller.ts + listFileUsage
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.read
  query       : deleted_scope? (active|deleted|all)
  response    : { file, usages, usage_counts, filters }

[GET] /song-thanh/file-usages/:usageId
  domain      : file
  surface     : admin
  controller  : cms/src/file-admin-integration/controller.ts + getFileUsageDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.read
  response    : { usage, file }

[POST] /song-thanh/files
  domain      : file
  surface     : admin
  controller  : cms/src/file-admin-integration/controller.ts + createFileMetadata
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.create
  request     : { original_filename, stored_path, file_size, mime_type, storage_location, is_orphan? }
  response    : { file, usage_counts: { active, deleted } }
  note        : Metadata intake only. This route does not upload bytes or invent a storage adapter.

[POST] /song-thanh/files/upload
  domain      : file
  surface     : admin
  controller  : api/src/modules/file/file.controller.ts + uploadFile
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.create
  request     : multipart/form-data with file and optional purpose
  response    : { file, usage_counts: { active, deleted } }
  note        : Stores an allowed uploaded file under the local file-library storage root and creates matching file_metadata.

[POST] /song-thanh/files/:id/archive
  domain      : file
  surface     : admin
  controller  : cms/src/file-admin-integration/controller.ts + archiveFile
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.archive
  response    : { file, usage_counts: { active, deleted } }

[POST] /song-thanh/files/:id/restore
  domain      : file
  surface     : admin
  controller  : cms/src/file-admin-integration/controller.ts + restoreFile
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.file.restore
  response    : { file, usage_counts: { active, deleted } }
```

### 1.5 Product Category

```txt
[GET] /song-thanh/product-categories
  domain      : product_category
  surface     : admin
  controller  : cms/src/product-category-admin-integration/controller.ts + listCategories
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-category.read
  query       : q?, status? (active|inactive|all, default all), parent_id?, page? (default 1), page_size? (default 20), deleted_scope? (active|deleted|all, default active)
  response    :
    {
      items: Array<{
        id: string
        name: string
        slug: string
        parent_id: string | null
        parent_name: string | null
        description: string | null
        icon_file_id: string | null
        sort_order: number
        status: "active" | "inactive"
        created_at: string
        updated_at: string
        deleted_at: string | null
        active_product_group_count: number
      }>
      pagination: { page: number, page_size: number, total: number, page_count: number }
      filters: { q: string | null, status: "active" | "inactive" | "all", parent_id: string | null, deleted_scope: "active" | "deleted" | "all" }
    }
  errors      : 400 invalid query | 403 missing product-category.read

[POST] /song-thanh/product-categories
  domain      : product_category
  surface     : admin
  controller  : cms/src/product-category-admin-integration/controller.ts + createCategory
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-category.create
  request     :
    {
      name: string
      slug: string
      parent_id?: string | null
      description?: string | null
      icon_file_id?: string | null
      sort_order?: number
      status?: "active" | "inactive"
    }
  response    :
    {
      category: {
        id: string
        name: string
        slug: string
        parent_id: string | null
        description: string | null
        icon_file_id: string | null
        sort_order: number
        status: "active" | "inactive"
        created_at: string
        updated_at: string
        deleted_at: string | null
      }
      dependency_counts: { active_product_groups: number }
    }
  errors      : 400 invalid body | 403 missing product-category.create | 404 parent/file not found | 409 slug conflict or invalid level selection / parent depth

[GET] /song-thanh/product-categories/:id
  domain      : product_category
  surface     : admin
  controller  : cms/src/product-category-admin-integration/controller.ts + getCategoryDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-category.read
  response    : same shape as POST /song-thanh/product-categories response
  errors      : 400 invalid UUID | 403 missing product-category.read | 404 category not found

[PUT] /song-thanh/product-categories/:id
  domain      : product_category
  surface     : admin
  controller  : cms/src/product-category-admin-integration/controller.ts + updateCategory
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-category.update
  request     :
    {
      name?: string
      slug?: string
      parent_id?: string | null
      description?: string | null
      icon_file_id?: string | null
      sort_order?: number
      status?: "active" | "inactive"
    }
  response    : same shape as POST /song-thanh/product-categories response
  errors      : 400 invalid UUID/body | 403 missing product-category.update | 404 category/parent/file not found | 409 slug conflict / invalid parent level / depth limit

[POST] /song-thanh/product-categories/:id/archive
  domain      : product_category
  surface     : admin
  controller  : cms/src/product-category-admin-integration/controller.ts + archiveCategory
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-category.archive
  request     : {}
  response    : same shape as POST /song-thanh/product-categories response
  errors      : 400 invalid UUID | 403 missing product-category.archive | 404 active category not found | 409 active product_group dependency exists

[POST] /song-thanh/product-categories/:id/restore
  domain      : product_category
  surface     : admin
  controller  : cms/src/product-category-admin-integration/controller.ts + restoreCategory
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-category.restore
  request     : {}
  response    : same shape as POST /song-thanh/product-categories response
  errors      : 400 invalid UUID | 403 missing product-category.restore | 404 deleted category not found | 409 parent chain invalid
```

### 1.6 Brand

```txt
[GET] /song-thanh/brands
  domain      : brand
  surface     : admin
  controller  : cms/src/brand-admin-integration/controller.ts + listBrands
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.brand.read
  query       : q?, primary_category_id?, status? (active|inactive|all, default all), page? (default 1), page_size? (default 20), deleted_scope? (active|deleted|all, default active)
  notes       : brand là entity độc lập. primary_category_id là trường compatibility/filter, không phải quan hệ bắt buộc của nghiệp vụ chính.
  response    :
    {
      items: Array<{
        id: string
        name: string
        slug: string
        primary_category_id?: string | null
        primary_category_name: string | null
        logo_file_id: string | null
        description: string | null
        website_url: string | null
        sort_order: number
        status: "active" | "inactive"
        created_at: string
        updated_at: string
        deleted_at: string | null
        active_product_group_count: number
      }>
      pagination: { page: number, page_size: number, total: number, page_count: number }
      filters: { q: string | null, primary_category_id: string | null, status: "active" | "inactive" | "all", deleted_scope: "active" | "deleted" | "all" }
    }
  errors      : 400 invalid query | 403 missing brand.read

[POST] /song-thanh/brands
  domain      : brand
  surface     : admin
  controller  : cms/src/brand-admin-integration/controller.ts + createBrand
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.brand.create
  request     :
    {
      name: string
      slug: string
      primary_category_id?: string
      logo_file_id?: string | null
      description?: string | null
      website_url?: string | null
      sort_order?: number
      status?: "active" | "inactive"
    }
  response    :
    {
      brand: {
        id: string
        name: string
        slug: string
        primary_category_id?: string | null
        logo_file_id: string | null
        description: string | null
        website_url: string | null
        sort_order: number
        status: "active" | "inactive"
        created_at: string
        updated_at: string
        deleted_at: string | null
      }
      dependency_counts: { active_product_groups: number }
    }
  errors      : 400 invalid body | 403 missing brand.create | 404 logo file not found | 409 slug conflict or invalid compatibility category

[GET] /song-thanh/brands/:id
  domain      : brand
  surface     : admin
  controller  : cms/src/brand-admin-integration/controller.ts + getBrandDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.brand.read
  response    : same shape as POST /song-thanh/brands response
  errors      : 400 invalid UUID | 403 missing brand.read | 404 brand not found

[PUT] /song-thanh/brands/:id
  domain      : brand
  surface     : admin
  controller  : cms/src/brand-admin-integration/controller.ts + updateBrand
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.brand.update
  request     :
    {
      name?: string
      slug?: string
      primary_category_id?: string
      logo_file_id?: string | null
      description?: string | null
      website_url?: string | null
      sort_order?: number
      status?: "active" | "inactive"
    }
  notes       : `status = inactive` là thao tác ẩn thương hiệu khỏi public; product group gắn brand này không được xuất hiện ngoài website qua public visibility guard, không cần update hàng loạt product_group.
  response    : same shape as POST /song-thanh/brands response
  errors      : 400 invalid UUID/body | 403 missing brand.update | 404 brand/logo file not found | 409 slug conflict or invalid compatibility category

[POST] /song-thanh/brands/:id/archive
  domain      : brand
  surface     : admin
  controller  : cms/src/brand-admin-integration/controller.ts + archiveBrand
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.brand.archive
  request     : {}
  response    : same shape as POST /song-thanh/brands response
  errors      : 400 invalid UUID | 403 missing brand.archive | 404 active brand not found | 409 active product_group dependency exists

[POST] /song-thanh/brands/:id/restore
  domain      : brand
  surface     : admin
  controller  : cms/src/brand-admin-integration/controller.ts + restoreBrand
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.brand.restore
  request     : {}
  response    : same shape as POST /song-thanh/brands response
  errors      : 400 invalid UUID | 403 missing brand.restore | 404 deleted brand not found | 409 invalid restore state
```

### 1.6.1 Brand Page

```txt
[GET] /song-thanh/brand-pages
  domain      : brand_page
  surface     : admin
  controller  : api/src/modules/brand-page/brand-page.controller.ts + listBrandPages
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : page_content.read
  query       : q?, brand_status? (active|inactive|all), page_status? (unpublished|published|archived|missing|all), deleted_scope? (active|deleted|all), page?, page_size?
  notes       : List is brand-owned. It starts from active/inactive Brand rows and shows whether each brand has a managed detail page.
  response    :
    {
      items: Array<{
        brand_id: string
        brand_name: string
        brand_slug: string
        brand_status: "active" | "inactive"
        brand_deleted_at: string | null
        brand_logo_file_id: string | null
        brand_website_url: string | null
        page_id: string | null
        title: string | null
        review_status: "draft" | "pending_review" | "approved" | "rejected" | null
        publish_status: "unpublished" | "published" | "archived" | null
        updated_at: string | null
        deleted_at: string | null
        active_product_group_count: number
        pinned_product_count: number
        missing_source_stat_count: number
      }>
      pagination: { page: number, page_size: number, total: number, page_count: number }
      filters: { q: string | null, brand_status: string, page_status: string, deleted_scope: string }
    }
  errors      : 400 invalid query | 403 missing page_content.read

[POST] /song-thanh/brand-pages
  domain      : brand_page
  surface     : admin
  controller  : api/src/modules/brand-page/brand-page.controller.ts + createBrandPage
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : page_content.create
  request     :
    {
      brand_id: string
      title: string
      excerpt?: string | null
      overview_title?: string | null
      overview_body?: string | null
      support_title?: string | null
      support_intro?: string | null
      support_items?: Array<{ title: string, description: string }> | null
      support_image_file_id?: string | null
      hero_banner_id?: string | null
      hero_title_size?: "medium" | "large" | "xlarge"
      hero_excerpt_size?: "medium" | "large"
      hero_eyebrow_color?: string | null
      hero_title_color?: string | null
      hero_excerpt_color?: string | null
      cta_title?: string | null
      cta_description?: string | null
      cta_button_label?: string | null
      cta_button_url?: string | null
      review_status?: "draft" | "pending_review" | "approved" | "rejected"
      publish_status?: "unpublished" | "published" | "archived"
      seo_title?: string | null
      seo_description?: string | null
      seo_og_image_file_id?: string | null
      stats?: Array<{ value: string, label: string, note?: string | null, source_url?: string | null, source_file_id?: string | null, is_verified?: boolean, sort_order?: number, status?: "active" | "inactive" }>
      sources?: Array<{ title: string, source_type?: "website" | "catalogue" | "certificate" | "other", url?: string | null, file_id?: string | null, description?: string | null, sort_order?: number, status?: "active" | "inactive" }>
      featured_product_group_ids?: string[]
    }
  response    :
    {
      brand_page: brand_page row
      brand: brand summary
      stats: brand_page_stat[]
      sources: brand_page_source[]
      featured_product_groups: brand_page_featured_product_group[]
      dependency_counts: { active_product_groups: number, pinned_product_groups: number, missing_source_stats: number }
    }
  errors      : 400 invalid body | 403 missing page_content.create | 404 brand/file/banner/product not found | 409 brand already has page, publish requires approved review, or pinned product belongs to another brand

[GET] /song-thanh/brand-pages/:id
  domain      : brand_page
  surface     : admin
  controller  : api/src/modules/brand-page/brand-page.controller.ts + getBrandPageDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : page_content.read
  response    : same shape as POST /song-thanh/brand-pages response
  errors      : 400 invalid UUID | 403 missing page_content.read | 404 brand page not found

[PUT] /song-thanh/brand-pages/:id
  domain      : brand_page
  surface     : admin
  controller  : api/src/modules/brand-page/brand-page.controller.ts + updateBrandPage
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : page_content.update
  request     : same fields as POST, but all optional and brand_id cannot change
  response    : same shape as POST /song-thanh/brand-pages response
  errors      : 400 invalid UUID/body | 403 missing page_content.update | 404 brand page/file/banner/product not found | 409 archived page, publish requires approved review, or pinned product belongs to another brand

[POST] /song-thanh/brand-pages/:id/archive
  domain      : brand_page
  surface     : admin
  controller  : api/src/modules/brand-page/brand-page.controller.ts + archiveBrandPage
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : page_content.archive
  request     : {}
  response    : same shape as POST /song-thanh/brand-pages response
  errors      : 400 invalid UUID | 403 missing page_content.archive | 404 active brand page not found | 409 already archived

[POST] /song-thanh/brand-pages/:id/restore
  domain      : brand_page
  surface     : admin
  controller  : api/src/modules/brand-page/brand-page.controller.ts + restoreBrandPage
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : page_content.restore
  request     : {}
  response    : same shape as POST /song-thanh/brand-pages response
  errors      : 400 invalid UUID | 403 missing page_content.restore | 404 deleted brand page not found | 409 not archived
```

### 1.7 Product Group

```txt
[GET] /song-thanh/product-groups
  domain      : product_group
  surface     : admin
  controller  : cms/src/product-group-admin-integration/controller.ts + listProductGroups
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.read
  query       :
    q?: string
    category_id?: string
    brand_id?: string
    status?: "active" | "inactive" | "all" (default "all")
    review_status?: "draft" | "pending_review" | "approved" | "rejected" | "all" (default "all")
    publish_status?: "unpublished" | "published" | "archived" | "all" (default "all")
    deleted_scope?: "active" | "deleted" | "all" (default "active")
    page?: number (default 1)
    page_size?: number (default 20, max 100)
  response    :
    {
      items: Array<{
        id: string
        name: string
        slug: string
        category_id: string
        category_name: string | null
        category_level_1_id: string | null
        category_level_1_name: string | null
        category_level_2_id: string | null
        category_level_2_name: string | null
        brand_id: string | null
        brand_name: string | null
        short_description: string | null
        detailed_description: string | null
        thumbnail_file_id: string | null
        review_status: "draft" | "pending_review" | "approved" | "rejected"
        publish_status: "unpublished" | "published" | "archived"
        seo_title: string | null
        seo_description: string | null
        seo_og_image_file_id: string | null
        status: "active" | "inactive"
        sort_order: number
        created_at: string
        updated_at: string
        deleted_at: string | null
        variant_count: number
        document_count: number
      }>
      pagination: { page: number, page_size: number, total: number, page_count: number }
      filters: {
        q: string | null
        category_id: string | null
        brand_id: string | null
        status: "active" | "inactive" | "all"
        review_status: "draft" | "pending_review" | "approved" | "rejected" | "all"
        publish_status: "unpublished" | "published" | "archived" | "all"
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  errors      : 400 invalid query | 403 missing product-group.read

[POST] /song-thanh/product-groups
  domain      : product_group
  surface     : admin
  controller  : cms/src/product-group-admin-integration/controller.ts + createProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.create
  request     :
    {
      name: string
      slug: string
      category_id: string
      brand_id?: string | null
      short_description?: string | null
      detailed_description?: string | null
      thumbnail_file_id?: string | null
      seo_title?: string | null
      seo_description?: string | null
      seo_og_image_file_id?: string | null
      sort_order?: number
      status?: "active" | "inactive"
      review_status?: "draft" | "pending_review" | "approved" | "rejected"
      publish_status?: "unpublished" | "published" | "archived"
    }
  response    :
    {
      product_group: {
        id: string
        name: string
        slug: string
        category_id: string
        category_name: string | null
        brand_id: string | null
        brand_name: string | null
        short_description: string | null
        detailed_description: string | null
        thumbnail_file_id: string | null
        review_status: "draft" | "pending_review" | "approved" | "rejected"
        publish_status: "unpublished" | "published" | "archived"
        seo_title: string | null
        seo_description: string | null
        seo_og_image_file_id: string | null
        status: "active" | "inactive"
        sort_order: number
        created_at: string
        updated_at: string
        deleted_at: string | null
      }
      dependency_counts: {
        active_variants: number
        active_documents: number
        active_images: number
        active_service_relations: number
        active_project_relations: number
        active_quote_items: number
      }
    }
  errors      : 400 invalid body | 403 missing product-group.create | 404 category/brand/file reference not found | 409 slug conflict / category level invalid

[GET] /song-thanh/product-groups/:id
  domain      : product_group
  surface     : admin
  controller  : cms/src/product-group-admin-integration/controller.ts + getProductGroupDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.read
  response    : same shape as POST /song-thanh/product-groups response
  errors      : 400 invalid UUID | 403 missing product-group.read | 404 product group not found

[PUT] /song-thanh/product-groups/:id
  domain      : product_group
  surface     : admin
  controller  : cms/src/product-group-admin-integration/controller.ts + updateProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.update
  request     :
    {
      name?: string
      slug?: string
      category_id?: string
      brand_id?: string | null
      short_description?: string | null
      detailed_description?: string | null
      thumbnail_file_id?: string | null
      seo_title?: string | null
      seo_description?: string | null
      seo_og_image_file_id?: string | null
      sort_order?: number
      status?: "active" | "inactive"
      review_status?: "draft" | "pending_review" | "approved" | "rejected"
      publish_status?: "unpublished" | "published" | "archived"
    }
  response    : same shape as POST /song-thanh/product-groups response
  errors      : 400 invalid UUID/body | 403 missing product-group.update | 404 product group/category/brand/file reference not found | 409 slug conflict / category level invalid

[GET] /song-thanh/product-groups/:id/highlight-specs
  domain      : product_highlight_spec
  surface     : admin
  controller  : api/src/modules/product-group/product-group.controller.ts + listProductHighlightSpecs
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.read
  query       :
    variant_id?: string
  response    :
    {
      items: Array<{
        id: string
        product_group_id: string
        product_variant_id: string | null
        source_type: "product_spec" | "variant_spec" | "variant_attribute" | "manual"
        source_id: string | null
        display_label: string
        display_value: string
        sort_order: number
        created_at: string
        updated_at: string
        deleted_at: string | null
      }>
      filters: { product_group_id: string, product_variant_id: string | null }
    }
  errors      : 400 invalid UUID | 403 missing product-group.read | 404 product group/variant not found

[GET] /song-thanh/product-groups/:id/highlight-spec-suggestions
  domain      : product_highlight_spec
  surface     : admin
  controller  : api/src/modules/product-group/product-group.controller.ts + listProductHighlightSpecSuggestions
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.read
  query       :
    variant_id?: string
  response    :
    {
      items: Array<{
        source_type: "product_spec" | "variant_spec" | "variant_attribute"
        source_id: string
        product_group_id: string
        product_variant_id: string | null
        source_label: string
        source_value: string
        source_sort_order: number
        suggested_label: string
        suggested_value: string
        already_highlighted: boolean
        is_recommended: boolean
        recommendation_rank: number
      }>
      filters: { product_group_id: string, product_variant_id: string | null }
    }
  behavior    : suggests rows from shared `product_spec`; when `variant_id` is supplied, also suggests `variant_spec` and `variant_attribute`. Recommended ranking favors common quick-spec labels such as power, lumen, size, warranty, CCT, and voltage.
  errors      : 400 invalid UUID | 403 missing product-group.read | 404 product group/variant not found

[POST] /song-thanh/product-groups/:id/highlight-specs
  domain      : product_highlight_spec
  surface     : admin
  controller  : api/src/modules/product-group/product-group.controller.ts + createProductHighlightSpec
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.update
  request     :
    {
      product_variant_id?: string | null
      source_type?: "product_spec" | "variant_spec" | "variant_attribute" | "manual"
      source_id?: string | null
      display_label?: string | null
      display_value?: string | null
      sort_order?: number
    }
  response    : `{ highlight_spec, items, filters }`; `items` reloads the active highlight specs for the same group/variant display scope.
  behavior    : `manual` rows require `display_label` and `display_value`; sourced rows copy label/value from the source when display fields are omitted and prevent duplicate active source usage in the same display scope.
  errors      : 400 invalid body/UUID | 403 missing product-group.update | 404 product group/variant/source not found | 409 archived product group or duplicate source

[PUT] /song-thanh/product-groups/:id/highlight-specs/:highlightId
  domain      : product_highlight_spec
  surface     : admin
  controller  : api/src/modules/product-group/product-group.controller.ts + updateProductHighlightSpec
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.update
  request     : `{ display_label?: string, display_value?: string, sort_order?: number }`
  response    : `{ highlight_spec, items, filters }`; `items` reloads the same display scope.
  errors      : 400 invalid UUID/body | 403 missing product-group.update | 404 product group/highlight spec not found | 409 archived product group

[POST] /song-thanh/product-groups/:id/highlight-specs/reorder
  domain      : product_highlight_spec
  surface     : admin
  controller  : api/src/modules/product-group/product-group.controller.ts + reorderProductHighlightSpecs
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.update
  request     : `{ items: Array<{ id: string, sort_order: number }> }`
  response    : `{ items, filters }`; all reordered rows must belong to the same group/variant display scope.
  errors      : 400 invalid UUID/body/scope | 403 missing product-group.update | 404 product group/highlight spec not found | 409 archived product group

[POST] /song-thanh/product-groups/:id/highlight-specs/:highlightId/archive
  domain      : product_highlight_spec
  surface     : admin
  controller  : api/src/modules/product-group/product-group.controller.ts + archiveProductHighlightSpec
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.update
  request     : {}
  response    : `{ items, filters }`; delete behavior is soft-delete through `deleted_at`.
  errors      : 400 invalid UUID | 403 missing product-group.update | 404 product group/highlight spec not found | 409 archived product group

[POST] /song-thanh/product-groups/:id/archive
  domain      : product_group
  surface     : admin
  controller  : cms/src/product-group-admin-integration/controller.ts + archiveProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.archive
  request     : {}
  response    : same shape as POST /song-thanh/product-groups response
  errors      : 400 invalid UUID | 403 missing product-group.archive | 404 active product group not found | 409 active dependency exists or archive state invalid

[POST] /song-thanh/product-groups/:id/restore
  domain      : product_group
  surface     : admin
  controller  : cms/src/product-group-admin-integration/controller.ts + restoreProductGroup
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-group.restore
  request     : {}
  response    : same shape as POST /song-thanh/product-groups response
  errors      : 400 invalid UUID | 403 missing product-group.restore | 404 deleted product group not found | 409 invalid restore state
```

### 1.8 Product Variant

```txt
[GET] /song-thanh/product-variants
  domain      : product_variant
  surface     : admin
  controller  : cms/src/product-variant-admin-integration/controller.ts + listProductVariants
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.read
  query       :
    q?: string
    product_group_id?: string
    status?: "active" | "inactive" | "all" (default "all")
    review_status?: "draft" | "pending_review" | "approved" | "rejected" | "all" (default "all")
    publish_status?: "unpublished" | "published" | "archived" | "all" (default "all")
    price_mode?: "public_price" | "contact_for_quote" | "all" (default "all")
    deleted_scope?: "active" | "deleted" | "all" (default "active")
    page?: number (default 1)
    page_size?: number (default 20, max 100)
  response    :
    {
      items: Array<{
        id: string
        product_group_id: string
        product_group_name: string | null
        product_group_slug: string | null
        external_code: string | null
        sku: string
        model_code: string | null
        variant_name: string
        detailed_description: string | null
        image_file_id: string | null
        public_price_mode: "public_price" | "contact_for_quote"
        public_price_amount: number | null
        review_status: "draft" | "pending_review" | "approved" | "rejected"
        publish_status: "unpublished" | "published" | "archived"
        status: "active" | "inactive"
        sort_order: number
        created_at: string
        updated_at: string
        deleted_at: string | null
        active_quote_item_count: number
      }>
      pagination: { page: number, page_size: number, total: number, page_count: number }
      filters: {
        q: string | null
        product_group_id: string | null
        status: "active" | "inactive" | "all"
        review_status: "draft" | "pending_review" | "approved" | "rejected" | "all"
        publish_status: "unpublished" | "published" | "archived" | "all"
        price_mode: "public_price" | "contact_for_quote" | "all"
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  errors      : 400 invalid query | 403 missing product-variant.read

[POST] /song-thanh/product-variants
  domain      : product_variant
  surface     : admin
  controller  : cms/src/product-variant-admin-integration/controller.ts + createProductVariant
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.create
  request     :
    {
      product_group_id: string
      variant_name: string
      detailed_description?: string | null
      image_file_id?: string | null
      sku?: string
      external_code?: string | null
      model_code?: string | null
      public_price_mode?: "public_price" | "contact_for_quote"
      public_price_amount?: number | null
      sort_order?: number
      status?: "active" | "inactive"
      review_status?: "draft" | "pending_review" | "approved" | "rejected"
      publish_status?: "unpublished" | "published" | "archived"
    }
  behavior    : if `sku` is omitted or blank, backend auto-generates a deterministic SKU; if `status`, `review_status`, or `publish_status` are omitted, backend defaults are applied. `image_file_id`, when provided, writes the primary `product_image` row scoped to this variant and syncs `file_usage(entity_type='product_image', field_name='file_id')`.
  response    :
    {
      product_variant: {
        id: string
        product_group_id: string
        product_group_name: string | null
        product_group_slug: string | null
        external_code: string | null
        sku: string
        model_code: string | null
        variant_name: string
        detailed_description: string | null
        image_file_id: string | null
        public_price_mode: "public_price" | "contact_for_quote"
        public_price_amount: number | null
        review_status: "draft" | "pending_review" | "approved" | "rejected"
        publish_status: "unpublished" | "published" | "archived"
        status: "active" | "inactive"
        sort_order: number
        created_at: string
        updated_at: string
        deleted_at: string | null
      }
      dependency_counts: { active_quote_items: number }
    }
  errors      : 400 invalid body | 403 missing product-variant.create | 404 product group not found | 409 sku/external_code/model_code conflict or invalid price/workflow state

[GET] /song-thanh/product-variants/:id
  domain      : product_variant
  surface     : admin
  controller  : cms/src/product-variant-admin-integration/controller.ts + getProductVariantDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.read
  response    : same shape as POST /song-thanh/product-variants response
  errors      : 400 invalid UUID | 403 missing product-variant.read | 404 product variant not found

[PUT] /song-thanh/product-variants/:id
  domain      : product_variant
  surface     : admin
  controller  : cms/src/product-variant-admin-integration/controller.ts + updateProductVariant
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.update
  request     :
    {
      product_group_id?: string
      variant_name?: string
      detailed_description?: string | null
      image_file_id?: string | null
      sku?: string
      external_code?: string | null
      model_code?: string | null
      public_price_mode?: "public_price" | "contact_for_quote"
      public_price_amount?: number | null
      sort_order?: number
      status?: "active" | "inactive"
      review_status?: "draft" | "pending_review" | "approved" | "rejected"
      publish_status?: "unpublished" | "published" | "archived"
    }
  behavior    : if `image_file_id` is present, backend updates or clears the primary variant-linked `product_image` row and keeps its `product_group_id` aligned with the variant.
  response    : same shape as POST /song-thanh/product-variants response
  errors      : 400 invalid UUID/body | 403 missing product-variant.update | 404 product variant/product group not found | 409 sku/external_code/model_code conflict or invalid price/workflow state

[POST] /song-thanh/product-variants/:id/archive
  domain      : product_variant
  surface     : admin
  controller  : cms/src/product-variant-admin-integration/controller.ts + archiveProductVariant
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.archive
  request     : {}
  response    : same shape as POST /song-thanh/product-variants response
  errors      : 400 invalid UUID | 403 missing product-variant.archive | 404 active product variant not found | 409 active quote_item dependency exists or archive state invalid

[POST] /song-thanh/product-variants/:id/restore
  domain      : product_variant
  surface     : admin
  controller  : cms/src/product-variant-admin-integration/controller.ts + restoreProductVariant
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.restore
  request     : {}
  response    : same shape as POST /song-thanh/product-variants response
  errors      : 400 invalid UUID | 403 missing product-variant.restore | 404 deleted product variant not found | 409 invalid restore state

[GET] /song-thanh/product-variants/:id/attributes
  domain      : variant_attribute
  surface     : admin
  controller  : api/src/modules/product-variant/product-variant.controller.ts + listVariantAttributes
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.read
  response    :
    {
      items: [
        {
          id: string
          product_variant_id: string
          attribute_name: string
          attribute_value: string
          display_order: number
          created_by: number | null
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
      ]
    }
  errors      : 400 invalid UUID | 403 missing product-variant.read | 404 product variant not found

[POST] /song-thanh/product-variants/:id/attributes
  domain      : variant_attribute
  surface     : admin
  controller  : api/src/modules/product-variant/product-variant.controller.ts + createVariantAttribute
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.update
  request     :
    {
      attribute_name: string
      attribute_value: string
      display_order?: number
    }
  response    : { attribute, items }
  errors      : 400 invalid UUID/body | 403 missing product-variant.update | 404 product variant not found | 409 product variant archived

[PUT] /song-thanh/product-variants/:id/attributes/:attributeId
  domain      : variant_attribute
  surface     : admin
  controller  : api/src/modules/product-variant/product-variant.controller.ts + updateVariantAttribute
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.update
  request     :
    {
      attribute_name?: string
      attribute_value?: string
      display_order?: number
    }
  response    : { attribute, items }
  errors      : 400 invalid UUID/body | 403 missing product-variant.update | 404 product variant/attribute not found | 409 product variant or attribute archived

[POST] /song-thanh/product-variants/:id/attributes/:attributeId/archive
  domain      : variant_attribute
  surface     : admin
  controller  : api/src/modules/product-variant/product-variant.controller.ts + archiveVariantAttribute
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.product-variant.update
  request     : {}
  response    : { items }
  errors      : 400 invalid UUID | 403 missing product-variant.update | 404 product variant/attribute not found | 409 product variant or attribute already archived
```

### 1.9 Technical Document

```txt
[GET] /song-thanh/technical-documents
  domain      : technical_document
  surface     : admin
  controller  : cms/src/technical-document-admin-integration/controller.ts + listTechnicalDocuments
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.technical-document.read
  query       :
    q?: string
    document_type?: "datasheet" | "manual" | "catalogue" | "certificate" | "other" | "all" (default "all")
    product_group_id?: string
    product_variant_id?: string
    file_id?: string
    status?: "active" | "inactive" | "all" (default "all")
    is_public?: "true" | "false" | "all" (default "all")
    deleted_scope?: "active" | "deleted" | "all" (default "active")
    page?: number (default 1)
    page_size?: number (default 20, max 100)
  response    :
    {
      items: Array<{
        id: string
        product_group_id: string
        product_group_name: string | null
        product_group_slug: string | null
        product_variant_id: string | null
        product_variant_name: string | null
        document_name: string
        document_type: "datasheet" | "manual" | "catalogue" | "certificate" | "other"
        file_id: string
        file_original_filename: string | null
        version: string | null
        is_public: boolean
        status: "active" | "inactive"
        sort_order: number
        created_at: string
        updated_at: string
        deleted_at: string | null
        active_file_usage_count: number
      }>
      pagination: { page: number, page_size: number, total: number, page_count: number }
      filters: {
        q: string | null
        document_type: "datasheet" | "manual" | "catalogue" | "certificate" | "other" | "all"
        product_group_id: string | null
        product_variant_id: string | null
        file_id: string | null
        status: "active" | "inactive" | "all"
        is_public: "true" | "false" | "all"
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  errors      : 400 invalid query | 403 missing technical-document.read

[POST] /song-thanh/technical-documents
  domain      : technical_document
  surface     : admin
  controller  : cms/src/technical-document-admin-integration/controller.ts + createTechnicalDocument
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.technical-document.create
  request     :
    {
      product_group_id: string
      product_variant_id?: string | null
      document_name: string
      document_type?: "datasheet" | "manual" | "catalogue" | "certificate" | "other"
      file_id: string
      version?: string | null
      is_public?: boolean
      sort_order?: number
      status?: "active" | "inactive"
    }
  unsupported request fields:
    title, slug, description, review_status, publish_status, download_url, signed_url, public_url, file_binary, ocr_text, version_history.
  response    :
    {
      technical_document: {
        id: string
        product_group_id: string
        product_group_name: string | null
        product_group_slug: string | null
        product_variant_id: string | null
        product_variant_name: string | null
        document_name: string
        document_type: "datasheet" | "manual" | "catalogue" | "certificate" | "other"
        file_id: string
        file_original_filename: string | null
        version: string | null
        is_public: boolean
        status: "active" | "inactive"
        sort_order: number
        created_at: string
        updated_at: string
        deleted_at: string | null
      }
      dependency_counts: { active_file_usage: number }
    }
  errors      : 400 invalid body | 403 missing technical-document.create | 404 product group/product variant/file not found | 409 variant-group mismatch or file/business invalid

[GET] /song-thanh/technical-documents/:id
  domain      : technical_document
  surface     : admin
  controller  : cms/src/technical-document-admin-integration/controller.ts + getTechnicalDocumentDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.technical-document.read
  response    : same shape as POST /song-thanh/technical-documents response
  errors      : 400 invalid UUID | 403 missing technical-document.read | 404 technical document not found

[PUT] /song-thanh/technical-documents/:id
  domain      : technical_document
  surface     : admin
  controller  : cms/src/technical-document-admin-integration/controller.ts + updateTechnicalDocument
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.technical-document.update
  request     :
    {
      product_group_id?: string
      product_variant_id?: string | null
      document_name?: string
      document_type?: "datasheet" | "manual" | "catalogue" | "certificate" | "other"
      file_id?: string
      version?: string | null
      is_public?: boolean
      sort_order?: number
      status?: "active" | "inactive"
    }
  response    : same shape as POST /song-thanh/technical-documents response
  errors      : 400 invalid UUID/body | 403 missing technical-document.update | 404 technical document/product group/product variant/file not found | 409 variant-group mismatch or business invalid

[POST] /song-thanh/technical-documents/:id/archive
  domain      : technical_document
  surface     : admin
  controller  : cms/src/technical-document-admin-integration/controller.ts + archiveTechnicalDocument
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.technical-document.archive
  request     : {}
  response    : same shape as POST /song-thanh/technical-documents response
  side-effects: sets deleted_at and updated_by; soft-deletes file_usage rows for technical_document.file_id.
  errors      : 400 invalid UUID | 403 missing technical-document.archive | 404 active technical document not found | 409 invalid archive state

[POST] /song-thanh/technical-documents/:id/restore
  domain      : technical_document
  surface     : admin
  controller  : cms/src/technical-document-admin-integration/controller.ts + restoreTechnicalDocument
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.technical-document.restore
  request     : {}
  response    : same shape as POST /song-thanh/technical-documents response
  side-effects: clears deleted_at and sets updated_by; recreates file_usage for technical_document.file_id.
  errors      : 400 invalid UUID | 403 missing technical-document.restore | 404 deleted technical document not found | 409 variant-group mismatch or restore state invalid
```

### 1.10 Contact Workbench

```txt
[GET] /song-thanh/contacts
  domain      : contact_request
  surface     : admin
  controller  : cms/src/contact-admin-integration/controller.ts + listContacts
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.contact.read
  query       :
    q?: string
    status?: "new" | "in_progress" | "done" | "spam" | "invalid" | "all" (default "all")
    assigned_to?: number
    created_from?: string
    created_to?: string
    deleted_scope?: "active" | "deleted" | "all" (default "active")
    page?: number (default 1)
    page_size?: number (default 20, max 100)
  unsupported query fields:
    subject, customer_account_id, pipeline_stage, deal_value, lead_score, marketing_tags, source_campaign, priority_score.
  response    :
    {
      items: Array<{
        id: string
        customer_id: string | null
        full_name: string
        phone: string
        email: string | null
        company_name: string | null
        source_page: string | null
        status: "new" | "in_progress" | "done" | "spam" | "invalid"
        assigned_to: number | null
        assigned_to_label: string | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }>
      assignee_options: Array<{
        id: number
        label: string
        email: string | null
      }>
      pagination: { page: number, page_size: number, total: number, page_count: number }
      filters: {
        q: string | null
        status: "new" | "in_progress" | "done" | "spam" | "invalid" | "all"
        assigned_to: number | null
        created_from: string | null
        created_to: string | null
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  errors      : 400 invalid query | 403 missing contact.read

[GET] /song-thanh/contacts/:id
  domain      : contact_request
  surface     : admin
  controller  : cms/src/contact-admin-integration/controller.ts + getContactDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.contact.read
  response    :
    {
      contact: {
        id: string
        customer_id: string | null
        full_name: string
        phone: string
        email: string | null
        company_name: string | null
        message: string
        source_page: string | null
        status: "new" | "in_progress" | "done" | "spam" | "invalid"
        assigned_to: number | null
        assigned_to_label: string | null
        created_at: string
        updated_at: string
        deleted_at: string | null
        ip_address: string | null
        user_agent: string | null
      }
      internal_notes: Array<{
        id: string
        contact_id: string
        note_text: string
        added_by: number | null
        added_by_label: string | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }>
      assignee_options: Array<{
        id: number
        label: string
        email: string | null
      }>
    }
  errors      : 400 invalid UUID | 403 missing contact.read | 404 contact not found

[PUT] /song-thanh/contacts/:id/status
  domain      : contact_request
  surface     : admin
  controller  : cms/src/contact-admin-integration/controller.ts + updateContactStatus
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.contact.update-status
  request     :
    {
      status: "new" | "in_progress" | "done" | "spam" | "invalid"
    }
  unsupported request fields:
    full_name, phone, email, company_name, message, source_page, subject, pipeline_stage, deal_value, lead_score.
  response    : same shape as GET /song-thanh/contacts/:id response
  side-effects: updates contact_request.status; original customer-submitted fields stay read-only.
  errors      : 400 invalid UUID/body/status | 403 missing contact.update-status | 404 contact not found | 409 contact is soft-deleted or invalid status state

[PUT] /song-thanh/contacts/:id/assignee
  domain      : contact_request
  surface     : admin
  controller  : cms/src/contact-admin-integration/controller.ts + assignContact
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.contact.assign
  request     :
    {
      assigned_to: number | null
    }
  response    : same shape as GET /song-thanh/contacts/:id response
  side-effects: updates contact_request.assigned_to after validating the Strapi admin user id when non-null.
  errors      : 400 invalid UUID/body/assigned_to | 403 missing contact.assign | 404 contact or assignee not found | 409 contact is soft-deleted

[POST] /song-thanh/contacts/:id/internal-notes
  domain      : contact_internal_note
  surface     : admin
  controller  : cms/src/contact-admin-integration/controller.ts + createInternalNote
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.contact-note.create
  request     :
    {
      note_text: string
    }
  response    : same shape as GET /song-thanh/contacts/:id response
  side-effects: inserts contact_internal_note row with added_by set from current Strapi admin user.
  errors      : 400 invalid UUID/body or blank note_text | 403 missing contact-note.create | 404 contact not found | 409 contact is soft-deleted
```

### 1.10A Customer Profile Workbench

```txt
[GET] /song-thanh/customers
  domain      : customer_profile
  surface     : admin
  controller  : api/src/modules/customer/customer.controller.ts + listCustomers
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : customer.read
  query       :
    q?: string
    source_kind?: "all" | "contact" | "quote" | "both" (default "all")
    deleted_scope?: "active" | "deleted" | "all" (default "active")
    page?: number (default 1)
    page_size?: number (default 20, max 100)
  unsupported query fields:
    address, pipeline_stage, deal_value, lead_score, marketing_tags, last_contact_owner, merge_candidate.
  response    :
    {
      items: Array<{
        id: string
        full_name: string
        phone: string | null
        email: string | null
        company_name: string | null
        created_at: string
        updated_at: string
        deleted_at: string | null
        contact_count: number
        quote_count: number
        last_interaction_at: string | null
        last_interaction_kind: "contact" | "quote" | "both" | null
      }>
      pagination: { page: number, page_size: number, total: number, page_count: number }
      filters: {
        q: string | null
        source_kind: "all" | "contact" | "quote" | "both"
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  notes       : list rows come from `customer_profile`, while counts and `last_interaction_*` are derived live from linked `contact_request` and `quote_request`.
  errors      : 400 invalid query | 403 missing customer.read

[POST] /song-thanh/customers
  domain      : customer_profile
  surface     : admin
  controller  : api/src/modules/customer/customer.controller.ts + createCustomer
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : customer.create
  request     :
    {
      full_name: string
      phone?: string | null
      email?: string | null
      company_name?: string | null
    }
  unsupported request fields:
    address, contact_ids, quote_ids, pipeline_stage, tags, assigned_to, deleted_at.
  response    : same shape as GET /song-thanh/customers/:id response
  side-effects: inserts one `customer_profile` row only; does not create, edit, or relink `contact_request` / `quote_request` rows.
  errors      : 400 invalid body or blank full_name | 403 missing customer.create

[GET] /song-thanh/customers/:id
  domain      : customer_profile
  surface     : admin
  controller  : api/src/modules/customer/customer.controller.ts + getCustomerDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : customer.read
  response    :
    {
      customer: {
        id: string
        full_name: string
        phone: string | null
        email: string | null
        company_name: string | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }
      summary: {
        contact_count: number
        quote_count: number
        last_interaction_at: string | null
        last_interaction_kind: "contact" | "quote" | "both" | null
      }
      interactions: Array<{
        interaction_type: "contact" | "quote"
        source_id: string
        occurred_at: string
        status: string
        deleted_at: string | null
        full_name: string
        company_name: string | null
        phone: string | null
        email: string | null
        summary: string | null
        source_page: string | null
        item_count: number | null
      }>
      contacts: Array<{
        id: string
        full_name: string
        phone: string
        email: string | null
        company_name: string | null
        message: string
        source_page: string | null
        status: string
        assigned_to: number | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }>
      quotes: Array<{
        id: string
        full_name: string
        company_name: string | null
        phone: string
        email: string | null
        message: string | null
        status: string
        assigned_to: number | null
        created_at: string
        updated_at: string
        deleted_at: string | null
        item_count: number
      }>
    }
  notes       : detail is a customer workbench read model. The underlying customer-submitted records remain `contact_request` and `quote_request`.
  errors      : 400 invalid UUID | 403 missing customer.read | 404 customer profile not found

[PUT] /song-thanh/customers/:id
  domain      : customer_profile
  surface     : admin
  controller  : api/src/modules/customer/customer.controller.ts + updateCustomer
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : customer.update
  request     :
    {
      full_name?: string
      phone?: string | null
      email?: string | null
      company_name?: string | null
    }
  unsupported request fields:
    address, contact_ids, quote_ids, interaction_history, assigned_to, deleted_at.
  response    : same shape as GET /song-thanh/customers/:id response
  side-effects: updates only the `customer_profile` row. It does not rewrite original customer-submitted fields in linked contact/quote records.
  errors      : 400 invalid UUID/body | 403 missing customer.update | 404 customer profile not found | 409 customer profile is archived

[POST] /song-thanh/customers/:id/archive
  domain      : customer_profile
  surface     : admin
  controller  : api/src/modules/customer/customer.controller.ts + archiveCustomer
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : customer.archive
  request     : {}
  response    : same shape as GET /song-thanh/customers/:id response
  side-effects: sets `customer_profile.deleted_at`; linked `contact_request` and `quote_request` rows stay unchanged.
  errors      : 400 invalid UUID | 403 missing customer.archive | 404 customer profile not found | 409 customer profile is already archived

[POST] /song-thanh/customers/:id/restore
  domain      : customer_profile
  surface     : admin
  controller  : api/src/modules/customer/customer.controller.ts + restoreCustomer
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : customer.restore
  request     : {}
  response    : same shape as GET /song-thanh/customers/:id response
  side-effects: clears `customer_profile.deleted_at`; linked `contact_request` and `quote_request` rows stay unchanged.
  errors      : 400 invalid UUID | 403 missing customer.restore | 404 customer profile not found | 409 customer profile is not archived
```

### 1.11 Quote Workbench

```txt
[GET] /song-thanh/quotes
  domain      : quote_request
  surface     : admin
  controller  : cms/src/quote-admin-integration/controller.ts + listQuotes
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.quote.read
  query       :
    q?: string
    status?: "new" | "in_progress" | "done" | "spam" | "invalid" | "all" (default "all")
    assigned_to?: number
    product_group_id?: string
    product_variant_id?: string
    created_from?: string
    created_to?: string
    deleted_scope?: "active" | "deleted" | "all" (default "active")
    page?: number (default 1)
    page_size?: number (default 20, max 100)
  unsupported query fields:
    cart_id, order_id, invoice_id, payment_status, payment_method, pipeline_stage, deal_value, lead_score.
  response    :
    {
      items: Array<{
        id: string
        customer_id: string | null
        full_name: string
        company_name: string | null
        phone: string
        email: string | null
        status: "new" | "in_progress" | "done" | "spam" | "invalid"
        assigned_to: number | null
        assigned_to_label: string | null
        created_at: string
        updated_at: string
        deleted_at: string | null
        item_count: number
        first_item: {
          id: string
          quote_request_id: string
          product_group_id: string
          product_group_name: string | null
          product_group_status: string | null
          product_group_deleted_at: string | null
          product_variant_id: string | null
          product_variant_name: string | null
          product_variant_sku: string | null
          product_variant_status: string | null
          product_variant_deleted_at: string | null
          quantity: number | null
          notes: string | null
          created_at: string
          updated_at: string
          deleted_at: string | null
        } | null
      }>
      assignee_options: Array<{
        id: number
        label: string
        email: string | null
      }>
      pagination: { page: number, page_size: number, total: number, page_count: number }
      filters: {
        q: string | null
        status: "new" | "in_progress" | "done" | "spam" | "invalid" | "all"
        assigned_to: number | null
        product_group_id: string | null
        product_variant_id: string | null
        created_from: string | null
        created_to: string | null
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  notes       : quote item labels are read-only joins from product_group/product_variant. The schema has no price, total, order, payment, or quote item edit surface here.
  errors      : 400 invalid query | 403 missing quote.read

[GET] /song-thanh/quotes/:id
  domain      : quote_request
  surface     : admin
  controller  : cms/src/quote-admin-integration/controller.ts + getQuoteDetail
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.quote.read
  response    :
    {
      quote: {
        id: string
        customer_id: string | null
        full_name: string
        company_name: string | null
        phone: string
        email: string | null
        address: string | null
        message: string | null
        status: "new" | "in_progress" | "done" | "spam" | "invalid"
        assigned_to: number | null
        assigned_to_label: string | null
        created_at: string
        updated_at: string
        deleted_at: string | null
        ip_address: string | null
        user_agent: string | null
      }
      items: Array<{
        id: string
        quote_request_id: string
        product_group_id: string
        product_group_name: string | null
        product_group_status: string | null
        product_group_deleted_at: string | null
        product_variant_id: string | null
        product_variant_name: string | null
        product_variant_sku: string | null
        product_variant_status: string | null
        product_variant_deleted_at: string | null
        quantity: number | null
        notes: string | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }>
      internal_notes: Array<{
        id: string
        quote_id: string
        note_text: string
        added_by: number | null
        added_by_label: string | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }>
      assignee_options: Array<{
        id: number
        label: string
        email: string | null
      }>
    }
  errors      : 400 invalid UUID | 403 missing quote.read | 404 quote not found

[PUT] /song-thanh/quotes/:id/status
  domain      : quote_request
  surface     : admin
  controller  : cms/src/quote-admin-integration/controller.ts + updateQuoteStatus
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.quote.update-status
  request     :
    {
      status: "new" | "in_progress" | "done" | "spam" | "invalid"
    }
  unsupported request fields:
    full_name, phone, email, company_name, address, message, quote items, totals, cart_id, order_id, payment fields.
  response    : same shape as GET /song-thanh/quotes/:id response
  side-effects: updates quote_request.status; original customer-submitted fields and quote_item rows stay read-only.
  errors      : 400 invalid UUID/body/status | 403 missing quote.update-status | 404 quote not found | 409 quote is soft-deleted or invalid status state

[PUT] /song-thanh/quotes/:id/assignee
  domain      : quote_request
  surface     : admin
  controller  : cms/src/quote-admin-integration/controller.ts + assignQuote
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.quote.assign
  request     :
    {
      assigned_to: number | null
    }
  response    : same shape as GET /song-thanh/quotes/:id response
  side-effects: updates quote_request.assigned_to after validating the Strapi admin user id when non-null.
  errors      : 400 invalid UUID/body/assigned_to | 403 missing quote.assign | 404 quote or assignee not found | 409 quote is soft-deleted

[POST] /song-thanh/quotes/:id/internal-notes
  domain      : quote_internal_note
  surface     : admin
  controller  : cms/src/quote-admin-integration/controller.ts + createInternalNote
  auth        : authenticated
  rbac        : enforced
  status      : ready
  permission  : admin::song-thanh.quote-note.create
  request     :
    {
      note_text: string
    }
  response    : same shape as GET /song-thanh/quotes/:id response
  side-effects: inserts quote_internal_note row with added_by set from current Strapi admin user.
  errors      : 400 invalid UUID/body or blank note_text | 403 missing quote-note.create | 404 quote not found | 409 quote is soft-deleted
```

### 1.12 Website Settings

Readiness: `code-backed`

Schema source: `company_info` singleton and `company_social_link`.

Unsupported expected fields are intentionally omitted because they are not present in the current physical schema: `company_name`, `short_name`, `tax_code`, `phone`, `working_hours`, `google_map_url`, `seo_title`, `seo_description`, `status` on `company_info`.

```txt
[GET] /song-thanh/website-settings
  action      : admin::song-thanh.website-settings.read
  query       : none
  response 200:
    {
      settings: {
        id: string
        display_name: string
        legal_name: string
        hotline: string
        hotlines: string[]
        email: string
        address: string
        map_embed_code: string | null
        working_hours_from: string | null
        working_hours_to: string | null
        working_days: string | null
        logo_file_id: string | null
        favicon_file_id: string | null
        created_by: number | null
        updated_by: number | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      } | null
      social_links: Array<{
        id: string
        company_info_id: string
        platform: string
        label: string
        url: string
        sort_order: number
        status: "active" | "inactive"
        created_by: number | null
        updated_by: number | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }>
    }
  notes       : settings is null only when no active company_info singleton exists yet; PUT can create the first singleton.
  errors      : 403 missing website-settings.read

[PUT] /song-thanh/website-settings
  action      : admin::song-thanh.website-settings.update
  request body:
    {
      display_name: string
      legal_name: string
      hotline: string
      hotlines?: string[]
      email: string
      address: string
      map_embed_code?: string | null
      working_hours_from?: string | null   // HH:mm or HH:mm:ss
      working_hours_to?: string | null     // HH:mm or HH:mm:ss
      working_days?: string | null
      logo_file_id?: string | null
      favicon_file_id?: string | null
    }
  response 200: same shape as GET /song-thanh/website-settings response
  side-effects:
    - creates the first active company_info singleton when none exists
    - updates the active company_info singleton otherwise
    - syncs file_usage for logo_file_id and favicon_file_id
    - sets updated_by from the current Strapi admin user
  errors      : 400 invalid JSON/body/email/time/UUID | 403 missing website-settings.update | 404 logo/favicon file_metadata not found | 409 singleton conflict

[GET] /song-thanh/website-settings/social-links
  action      : admin::song-thanh.website-settings.read
  query params:
    deleted_scope?: "active" | "deleted" | "all"   default: "active"
  response 200:
    {
      items: Array<{
        id: string
        company_info_id: string
        platform: string
        label: string
        url: string
        sort_order: number
        status: "active" | "inactive"
        created_by: number | null
        updated_by: number | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }>
      filters: {
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  errors      : 400 invalid query | 403 missing website-settings.read | 404 active company_info singleton not found

[POST] /song-thanh/website-settings/social-links
  action      : admin::song-thanh.website-settings-social-link.create
  request body:
    {
      platform: string
      label: string
      url: string              // http or https
      sort_order?: number      // default: 0
      status?: "active" | "inactive"   // default: "active"
    }
  response 201:
    {
      social_link: {
        id: string
        company_info_id: string
        platform: string
        label: string
        url: string
        sort_order: number
        status: "active" | "inactive"
        created_by: number | null
        updated_by: number | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }
    }
  side-effects: inserts company_social_link under the active company_info singleton; sets created_by and updated_by.
  errors      : 400 invalid JSON/body/url/status | 403 missing website-settings-social-link.create | 404 active company_info singleton not found

[PUT] /song-thanh/website-settings/social-links/:id
  action      : admin::song-thanh.website-settings-social-link.update
  request body:
    {
      platform?: string
      label?: string
      url?: string              // http or https
      sort_order?: number
      status?: "active" | "inactive"
    }
  response 200:
    {
      social_link: {
        id: string
        company_info_id: string
        platform: string
        label: string
        url: string
        sort_order: number
        status: "active" | "inactive"
        created_by: number | null
        updated_by: number | null
        created_at: string
        updated_at: string
        deleted_at: string | null
      }
    }
  side-effects: updates active company_social_link; sets updated_by from the current Strapi admin user.
  errors      : 400 invalid UUID/JSON/body/url/status | 403 missing website-settings-social-link.update | 404 social link not found

[POST] /song-thanh/website-settings/social-links/:id/archive
  action      : admin::song-thanh.website-settings-social-link.archive
  request body: none
  response 200:
    {
      social_link: {
        id: string
        company_info_id: string
        platform: string
        label: string
        url: string
        sort_order: number
        status: "active" | "inactive"
        created_by: number | null
        updated_by: number | null
        created_at: string
        updated_at: string
        deleted_at: string
      }
    }
  side-effects: sets deleted_at and updated_by on company_social_link; schema trigger sets status to inactive.
  errors      : 400 invalid UUID | 403 missing website-settings-social-link.archive | 404 social link not found | 409 social link already archived

[POST] /song-thanh/website-settings/social-links/:id/restore
  action      : admin::song-thanh.website-settings-social-link.restore
  request body: none
  response 200:
    {
      social_link: {
        id: string
        company_info_id: string
        platform: string
        label: string
        url: string
        sort_order: number
        status: "active" | "inactive"
        created_by: number | null
        updated_by: number | null
        created_at: string
        updated_at: string
        deleted_at: null
      }
    }
  side-effects: clears deleted_at and sets updated_by on company_social_link; schema trigger sets status to active.
  errors      : 400 invalid UUID | 403 missing website-settings-social-link.restore | 404 deleted social link or active company_info singleton not found
```

### 1.13 Menu Manager

Readiness: `code-backed`

Schema source: `menu` and `menu_item`.

The current schema does not contain `code`, `location`, `description`, `label`, `url`, `target`, `rel`, `icon_file_id`, `page_content_id`, `entity_type`, or `entity_id`. The admin contract therefore uses real columns only: `menu.position`, `menu_item.title`, `menu_item.link_type`, and `menu_item.link_target`.

```txt
Menu:
{
  id: string
  name: string
  position: "header" | "footer" | "mobile"
  status: "active" | "inactive"
  created_by: number | null
  updated_by: number | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

MenuItem:
{
  id: string
  menu_id: string
  parent_id: string | null
  title: string
  link_type: "internal" | "external" | "anchor" | "group"
  link_target: string | null
  sort_order: number
  status: "active" | "inactive"
  created_by: number | null
  updated_by: number | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

MenuItemNode: MenuItem & {
  children: Array<MenuItemNode>
}

MenuDetail:
{
  menu: Menu
  items: Array<MenuItemNode>
  flat_items: Array<MenuItem>
}

[GET] /song-thanh/menus
  action      : admin::song-thanh.menu.read
  query params:
    q?: string
    position?: "header" | "footer" | "mobile" | "all"   default: "all"
    status?: "active" | "inactive" | "all"              default: "all"
    deleted_scope?: "active" | "deleted" | "all"        default: "active"
    page?: number                                       default: 1
    page_size?: number                                  default: 20, max: 100
  response 200:
    {
      items: Array<Menu>
      pagination: {
        page: number
        page_size: number
        total: number
        page_count: number
      }
      filters: {
        q: string | null
        position: "header" | "footer" | "mobile" | "all"
        status: "active" | "inactive" | "all"
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  errors      : 400 invalid query | 403 missing menu.read

[POST] /song-thanh/menus
  action      : admin::song-thanh.menu.create
  request body:
    {
      name: string
      position: "header" | "footer" | "mobile"
      status?: "active" | "inactive"   // default: "active"
    }
  response 201: MenuDetail
  side-effects: inserts menu; sets created_by and updated_by from the current Strapi admin user.
  errors      : 400 invalid JSON/body/name/position/status | 403 missing menu.create | 409 position already in use

[GET] /song-thanh/menus/:id
  action      : admin::song-thanh.menu.read
  query params:
    item_deleted_scope?: "active" | "deleted" | "all"   default: "active"
  response 200: MenuDetail
  errors      : 400 invalid UUID/query | 403 missing menu.read | 404 menu not found

[PUT] /song-thanh/menus/:id
  action      : admin::song-thanh.menu.update
  request body:
    {
      name?: string
      position?: "header" | "footer" | "mobile"
      status?: "active" | "inactive"
    }
  response 200: MenuDetail
  side-effects: updates active menu; sets updated_by from the current Strapi admin user.
  errors      : 400 invalid UUID/JSON/body/name/position/status | 403 missing menu.update | 404 active menu not found | 409 position already in use

[POST] /song-thanh/menus/:id/archive
  action      : admin::song-thanh.menu.archive
  request body: none
  response 200: MenuDetail
  side-effects: sets deleted_at and updated_by on menu; schema trigger sets status to inactive.
  errors      : 400 invalid UUID | 403 missing menu.archive | 404 active menu not found

[POST] /song-thanh/menus/:id/restore
  action      : admin::song-thanh.menu.restore
  request body: none
  response 200: MenuDetail
  side-effects: clears deleted_at and sets updated_by on menu; schema trigger sets status to active.
  errors      : 400 invalid UUID | 403 missing menu.restore | 404 deleted menu not found | 409 position already in use

[POST] /song-thanh/menus/:id/items
  action      : admin::song-thanh.menu-item.create
  request body:
    {
      parent_id?: string | null
      title: string
      link_type: "internal" | "external" | "anchor" | "group"
      link_target?: string | null
      sort_order?: number       // default: 0
      status?: "active" | "inactive"   // default: "active"
    }
  response 201: MenuDetail
  validation:
    - parent_id must reference an active menu_item in the same menu when provided
    - link_type "group" requires link_target null
    - link_type "internal" requires link_target starting with "/"
    - link_type "external" requires an http/https URL
    - link_type "anchor" requires link_target starting with "#"
  errors      : 400 invalid UUID/JSON/body/link target/status | 403 missing menu-item.create | 404 menu or parent item not found | 409 parent belongs to another menu

[PUT] /song-thanh/menu-items/:itemId
  action      : admin::song-thanh.menu-item.update
  request body:
    {
      parent_id?: string | null
      title?: string
      link_type?: "internal" | "external" | "anchor" | "group"
      link_target?: string | null
      sort_order?: number
      status?: "active" | "inactive"
    }
  response 200: MenuDetail
  validation:
    - parent_id must reference an active menu_item in the same menu when provided
    - parent_id cannot reference the item itself
    - parent change cannot create an ancestor loop
    - link_target validation follows link_type as in create
  errors      : 400 invalid UUID/JSON/body/link target/status | 403 missing menu-item.update | 404 active item or parent item not found | 409 self-parent / ancestor loop / parent belongs to another menu

[POST] /song-thanh/menus/:id/items/reorder
  action      : admin::song-thanh.menu-item.reorder
  request body:
    {
      items: Array<{
        id: string
        parent_id?: string | null
        sort_order: number
      }>
    }
  response 200: MenuDetail
  validation:
    - items must be a non-empty array
    - item ids must be unique
    - all item ids must belong to the same active menu
    - parent ids in the payload must belong to the same menu
    - reorder cannot create self-parent or ancestor loops
  errors      : 400 invalid UUID/JSON/body | 403 missing menu-item.reorder | 404 menu not found | 409 duplicate item ids / item not in menu / invalid tree state

[POST] /song-thanh/menu-items/:itemId/archive
  action      : admin::song-thanh.menu-item.archive
  request body: none
  response 200: MenuDetail
  side-effects: sets deleted_at and updated_by on menu_item; schema trigger sets status to inactive.
  errors      : 400 invalid UUID | 403 missing menu-item.archive | 404 active item not found | 409 active child menu items must be archived first

[POST] /song-thanh/menu-items/:itemId/restore
  action      : admin::song-thanh.menu-item.restore
  request body: none
  response 200: MenuDetail
  side-effects: clears deleted_at and sets updated_by on menu_item; schema trigger sets status to active.
  errors      : 400 invalid UUID | 403 missing menu-item.restore | 404 deleted item or active menu not found | 409 parent item must be restored first
```

### 1.14 Page Content

Readiness: `code-backed`

Schema source: `page_content`.

This contract manages static/content pages only. Banner management, page builder blocks, public route rendering, public preview, and menu item page lookup are not part of this slice.

```txt
PageContent:
{
  id: string
  title: string
  slug: string
  excerpt: string | null
  content_html: string | null
  featured_image_file_id: string | null
  review_status: "draft" | "pending_review" | "approved" | "rejected"
  publish_status: "unpublished" | "published" | "archived"
  seo_title: string | null
  seo_description: string | null
  seo_og_image_file_id: string | null
  created_by: number | null
  updated_by: number | null
  approved_by: number | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

PageContentListItem:
{
  id: string
  title: string
  slug: string
  excerpt: string | null
  featured_image_file_id: string | null
  review_status: "draft" | "pending_review" | "approved" | "rejected"
  publish_status: "unpublished" | "published" | "archived"
  updated_by: number | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

PageContentDetail:
{
  page_content: PageContent
}

[GET] /song-thanh/page-contents
  action      : admin::song-thanh.page-content.read
  query params:
    q?: string
    review_status?: "draft" | "pending_review" | "approved" | "rejected" | "all"   default: "all"
    publish_status?: "unpublished" | "published" | "archived" | "all"             default: "all"
    deleted_scope?: "active" | "deleted" | "all"                                  default: "active"
    page?: number                                                                 default: 1
    page_size?: number                                                            default: 20, max: 100
  response 200:
    {
      items: Array<PageContentListItem>
      pagination: {
        page: number
        page_size: number
        total: number
        page_count: number
      }
      filters: {
        q: string | null
        review_status: "draft" | "pending_review" | "approved" | "rejected" | "all"
        publish_status: "unpublished" | "published" | "archived" | "all"
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  errors      : 400 invalid query | 403 missing page-content.read

[POST] /song-thanh/page-contents
  action      : admin::song-thanh.page-content.create
  request body:
    {
      title: string
      slug: string
      excerpt?: string | null
      content_html?: string | null
      featured_image_file_id?: string | null
      review_status?: "draft" | "pending_review" | "approved" | "rejected"        // default: "draft"
      publish_status?: "unpublished" | "published" | "archived"                  // default: "unpublished"
      seo_title?: string | null
      seo_description?: string | null
      seo_og_image_file_id?: string | null
    }
  response 201: PageContentDetail
  validation:
    - title must be non-blank and max 255 chars
    - slug must match ^[a-z0-9]+(?:-[a-z0-9]+)*$ and be globally unique
    - featured_image_file_id and seo_og_image_file_id must reference active file_metadata rows when provided
    - publish_status "published" requires review_status "approved"
  side-effects: inserts page_content; sets created_by and updated_by from current Strapi admin; may set approved_by when review_status is approved; creates file_usage rows for file references.
  errors      : 400 invalid JSON/body/status/slug/file UUID | 403 missing page-content.create | 404 referenced file not found | 409 slug conflict / publish without approval

[GET] /song-thanh/page-contents/:id
  action      : admin::song-thanh.page-content.read
  response 200: PageContentDetail
  errors      : 400 invalid UUID | 403 missing page-content.read | 404 page content not found

[PUT] /song-thanh/page-contents/:id
  action      : admin::song-thanh.page-content.update
  request body:
    {
      title?: string
      slug?: string
      excerpt?: string | null
      content_html?: string | null
      featured_image_file_id?: string | null
      review_status?: "draft" | "pending_review" | "approved" | "rejected"
      publish_status?: "unpublished" | "published" | "archived"
      seo_title?: string | null
      seo_description?: string | null
      seo_og_image_file_id?: string | null
    }
  response 200: PageContentDetail
  validation:
    - only active page_content rows are editable
    - title, slug, status, file reference, and publish-readiness validation match create
  side-effects: updates page_content; sets updated_by from current Strapi admin; may set approved_by when review_status is approved; syncs file_usage rows when file references change.
  errors      : 400 invalid UUID/JSON/body/status/slug/file UUID | 403 missing page-content.update | 404 active page content or referenced file not found | 409 slug conflict / publish without approval

[POST] /song-thanh/page-contents/:id/archive
  action      : admin::song-thanh.page-content.archive
  request body: none
  response 200: PageContentDetail
  side-effects: sets deleted_at and updated_by on page_content; schema trigger syncs public workflow; active file_usage rows for page_content file references are soft-deleted.
  errors      : 400 invalid UUID | 403 missing page-content.archive | 404 active page content not found

[POST] /song-thanh/page-contents/:id/restore
  action      : admin::song-thanh.page-content.restore
  request body: none
  response 200: PageContentDetail
  side-effects: clears deleted_at and sets updated_by on page_content; file_usage rows are recreated for current file references.
  errors      : 400 invalid UUID | 403 missing page-content.restore | 404 deleted page content or referenced file not found
```

### 1.15 Banner

Readiness: `code-backed`

Schema source: `banner`.

This contract manages banner metadata only. Public homepage rendering, carousel behavior, page blocks, analytics, A/B testing, binary upload, and file picker behavior are not part of this slice.

```txt
Banner:
{
  id: string
  position: string
  title: string
  description: string | null
  content_position: "left" | "center" | "right"
  title_size: "small" | "medium" | "large"
  title_color: string
  description_color: string
  image_file_id: string
  image_mobile_file_id: string | null
  link_type: "internal" | "external" | "anchor" | "none"
  link_target: string | null
  cta_buttons: Array<{ text: string, url: string, color?: string, text_color?: string, style?: "solid" | "outline" | "ghost" }> | null
  sort_order: number
  status: "active" | "inactive"
  notes: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

BannerDetail:
{
  banner: Banner
}

[GET] /song-thanh/banners
  action      : admin::song-thanh.banner.read
  query params:
    q?: string
    position?: string
    link_type?: "internal" | "external" | "anchor" | "none" | "all"       default: "all"
    status?: "active" | "inactive" | "all"                                default: "all"
    deleted_scope?: "active" | "deleted" | "all"                          default: "active"
    page?: number                                                          default: 1
    page_size?: number                                                     default: 20, max: 100
  response 200:
    {
      items: Array<Banner>
      pagination: {
        page: number
        page_size: number
        total: number
        page_count: number
      }
      filters: {
        q: string | null
        position: string | null
        link_type: "internal" | "external" | "anchor" | "none" | "all"
        status: "active" | "inactive" | "all"
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  errors      : 400 invalid query | 403 missing banner.read

[POST] /song-thanh/banners
  action      : admin::song-thanh.banner.create
  request body:
    {
      position: string
      title: string
      description?: string | null
      content_position?: "left" | "center" | "right"                     // default: "left"
      title_size?: "small" | "medium" | "large"                          // default: "large"
      title_color?: string | null                                         // hex, default: "#ffffff"
      description_color?: string | null                                   // hex, default: "#ffffff"
      image_file_id: string
      image_mobile_file_id?: string | null
      link_type: "internal" | "external" | "anchor" | "none"
      link_target?: string | null
      cta_buttons?: Array<{ text: string, url: string, color?: string, text_color?: string, style?: "solid" | "outline" | "ghost" }> | null
      sort_order?: number
      status?: "active" | "inactive"                                      // default: "active"
      notes?: string | null
    }
  response 201: BannerDetail
  validation:
    - position is required, non-blank, max 32 chars
    - title is required, non-blank, max 255 chars
    - description is optional, max 500 chars
    - content_position must be left, center, or right
    - title_size must be small, medium, or large
    - title_color and description_color must be valid `#rrggbb` hex colors
    - image_file_id is required and must reference an active file_metadata row
    - image_mobile_file_id, when present, must reference an active file_metadata row
    - link_type must be internal, external, anchor, or none
    - link_target must be null when link_type is none
    - link_target is required and non-blank when link_type is not none
    - cta_buttons is optional and may contain at most 2 buttons
    - sort_order must be a smallint integer
    - status must be active or inactive
  side-effects: inserts banner; sets created_by and updated_by from current Strapi admin; creates file_usage rows for image_file_id and image_mobile_file_id when present.
  errors      : 400 invalid JSON/body/link/status/UUID | 403 missing banner.create | 404 referenced active file not found

[GET] /song-thanh/banners/:id
  action      : admin::song-thanh.banner.read
  response 200: BannerDetail
  errors      : 400 invalid UUID | 403 missing banner.read | 404 banner not found

[PUT] /song-thanh/banners/:id
  action      : admin::song-thanh.banner.update
  request body:
    {
      position?: string
      title?: string
      description?: string | null
      content_position?: "left" | "center" | "right"
      title_size?: "small" | "medium" | "large"
      title_color?: string | null
      description_color?: string | null
      image_file_id?: string
      image_mobile_file_id?: string | null
      link_type?: "internal" | "external" | "anchor" | "none"
      link_target?: string | null
      cta_buttons?: Array<{ text: string, url: string, color?: string, text_color?: string, style?: "solid" | "outline" | "ghost" }> | null
      sort_order?: number
      status?: "active" | "inactive"
      notes?: string | null
    }
  response 200: BannerDetail
  validation:
    - only active banner rows are editable
    - title, position, text style, image reference, link, CTA, sort_order, and status validation match create
  side-effects: updates banner; sets updated_by from current Strapi admin; syncs file_usage rows when image_file_id or image_mobile_file_id changes.
  errors      : 400 invalid UUID/JSON/body/link/status/file UUID | 403 missing banner.update | 404 active banner or referenced file not found

[POST] /song-thanh/banners/:id/archive
  action      : admin::song-thanh.banner.archive
  request body: none
  response 200: BannerDetail
  side-effects: sets deleted_at and updated_by on banner; schema trigger syncs status; active file_usage row for image_file_id is soft-deleted.
  errors      : 400 invalid UUID | 403 missing banner.archive | 404 active banner not found

[POST] /song-thanh/banners/:id/restore
  action      : admin::song-thanh.banner.restore
  request body: none
  response 200: BannerDetail
  side-effects: clears deleted_at and sets updated_by on banner; file_usage row is recreated for image_file_id.
  errors      : 400 invalid UUID | 403 missing banner.restore | 404 deleted banner or referenced active file not found
```

### 1.16 Redirect Manager

Readiness: `code-backed`

Schema source: `redirect_rule`.

This contract manages redirect records only. Public redirect execution, frontend middleware, Nginx/Cloudflare sync, analytics, hit counters, crawlers, regex rules, wildcard rules, and bulk import are not part of this slice.

Schema-supported fields are only `id`, `from_path`, `to_path`, `redirect_type`, `status`, `created_at`, `updated_at`, and `deleted_at` for the admin read model. The schema does not contain `sort_order` or `note`.

```txt
Redirect:
{
  id: string
  from_path: string
  to_path: string
  redirect_type: 301 | 302
  status: "active" | "inactive"
  created_at: string
  updated_at: string
  deleted_at: string | null
}

RedirectDetail:
{
  redirect: Redirect
}

[GET] /song-thanh/redirects
  action      : admin::song-thanh.redirect.read
  query params:
    q?: string
    redirect_type?: 301 | 302 | "all"                                     default: "all"
    status?: "active" | "inactive" | "all"                                default: "all"
    deleted_scope?: "active" | "deleted" | "all"                          default: "active"
    page?: number                                                          default: 1
    page_size?: number                                                     default: 20, max: 100
  response 200:
    {
      items: Array<Redirect>
      pagination: {
        page: number
        page_size: number
        total: number
        page_count: number
      }
      filters: {
        q: string | null
        redirect_type: 301 | 302 | "all"
        status: "active" | "inactive" | "all"
        deleted_scope: "active" | "deleted" | "all"
      }
    }
  errors      : 400 invalid query | 403 missing redirect.read

[POST] /song-thanh/redirects
  action      : admin::song-thanh.redirect.create
  request body:
    {
      from_path: string
      to_path: string
      redirect_type?: 301 | 302                                           // default: 301
      status?: "active" | "inactive"                                      // default: "active"
    }
  response 201: RedirectDetail
  validation:
    - from_path is required, non-blank, unique, and must start with "/"
    - to_path is required, non-blank, and must start with "/"
    - from_path must not equal to_path
    - redirect_type must be 301 or 302
    - status must be active or inactive
    - redirect loop is blocked by following non-deleted from_path -> to_path chains
  side-effects: inserts redirect_rule; sets created_by and updated_by from current Strapi admin.
  errors      : 400 invalid JSON/body/path/type/status | 403 missing redirect.create | 409 duplicate from_path / self redirect / redirect loop

[GET] /song-thanh/redirects/:id
  action      : admin::song-thanh.redirect.read
  response 200: RedirectDetail
  errors      : 400 invalid UUID | 403 missing redirect.read | 404 redirect rule not found

[PUT] /song-thanh/redirects/:id
  action      : admin::song-thanh.redirect.update
  request body:
    {
      from_path?: string
      to_path?: string
      redirect_type?: 301 | 302
      status?: "active" | "inactive"
    }
  response 200: RedirectDetail
  validation:
    - only active redirect_rule rows are editable
    - path, type, status, unique from_path, self redirect, and loop validation match create
  side-effects: updates redirect_rule; sets updated_by from current Strapi admin.
  errors      : 400 invalid UUID/JSON/body/path/type/status | 403 missing redirect.update | 404 active redirect rule not found | 409 duplicate from_path / self redirect / redirect loop

[POST] /song-thanh/redirects/:id/archive
  action      : admin::song-thanh.redirect.archive
  request body: none
  response 200: RedirectDetail
  side-effects: sets deleted_at and updated_by on redirect_rule; schema trigger syncs status.
  errors      : 400 invalid UUID | 403 missing redirect.archive | 404 active redirect rule not found

[POST] /song-thanh/redirects/:id/restore
  action      : admin::song-thanh.redirect.restore
  request body: none
  response 200: RedirectDetail
  validation:
    - restored rule must not create a self redirect or redirect loop
  side-effects: clears deleted_at and sets updated_by on redirect_rule.
  errors      : 400 invalid UUID | 403 missing redirect.restore | 404 deleted redirect rule not found | 409 self redirect / redirect loop
```

### 1.17 Audit Log

```txt
Readiness: code-backed
Backend:
  foundation : cms/src/audit-log/{schema,guardrails,service}.ts
  admin      : cms/src/audit-log-admin-integration/{service,controller,routes}.ts

Schema-backed fields:
  id, entity_type, entity_id, actor_id, action, old_value, new_value,
  changed_fields, ip_address, user_agent, created_at, updated_at, deleted_at

Schema gap notes:
  - actor_name, actor_email, entity_label, before_data, after_data, metadata are not columns in audit_log.
  - The admin contract uses old_value/new_value/changed_fields exactly as the schema stores them.
  - Audit Log is read-only in admin. No create/update/delete/archive/restore/export/replay/rollback route exists.

AuditLogListItem:
{
  id: string
  entity_type: string
  entity_id: string
  actor_id: number | null
  action: "create" | "update" | "soft_delete" | "restore" | "approve" | "publish" | "archive" | "apply_import" | "resolve_conflict" | "other"
  created_at: string
}

AuditLog:
{
  id: string
  entity_type: string
  entity_id: string
  actor_id: number | null
  action: "create" | "update" | "soft_delete" | "restore" | "approve" | "publish" | "archive" | "apply_import" | "resolve_conflict" | "other"
  old_value: unknown | null
  new_value: unknown | null
  changed_fields: string[] | null
  ip_address: string | null
  user_agent: string | null
  created_at: string
}

AuditLogDetail:
{
  audit_log: AuditLog
}

[GET] /song-thanh/audit-logs
  action      : admin::song-thanh.audit-log.read
  query params:
    q?: string
    actor_id?: string
    action?: "create" | "update" | "soft_delete" | "restore" | "approve" | "publish" | "archive" | "apply_import" | "resolve_conflict" | "other"
    entity_type?: string
    entity_id?: string
    created_from?: string
    created_to?: string
    page?: number                                                          default: 1
    page_size?: number                                                     default: 20, max: 100
  response 200:
    {
      items: Array<AuditLogListItem>
      pagination: {
        page: number
        page_size: number
        total: number
        page_count: number
      }
      filters: {
        q: string | null
        actor_id: number | null
        action: AuditLog["action"] | null
        entity_type: string | null
        entity_id: string | null
        created_from: string | null
        created_to: string | null
      }
    }
  validation:
    - actor_id must be a positive integer when provided
    - action must match chk_audit_log_action values
    - entity_type must be non-blank and 64 characters or fewer when provided
    - created_from and created_to must be valid date strings
    - created_to must not be earlier than created_from
    - page and page_size must be positive integers; page_size max is 100
  behavior:
    - returns non-deleted audit_log rows only
    - q searches entity_type, entity_id, and action
    - rows sort by created_at descending
  errors      : 400 invalid query | 403 missing audit-log.read

[GET] /song-thanh/audit-logs/:id
  action      : admin::song-thanh.audit-log.read
  response 200: AuditLogDetail
  behavior:
    - returns one non-deleted audit_log row
    - old_value/new_value are returned as JSON payloads for read-only viewer
    - changed_fields is returned as the schema-backed field-change list
  errors      : 400 invalid UUID | 403 missing audit-log.read | 404 audit log not found
```

### 1.18 Public Content Delivery

```txt
[GET] /public/site-shell
  domain      : site_shell
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + getSiteShell
  auth        : public
  status      : ready

[GET] /public/product-categories
  domain      : product_category
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + listPublicProductCategories
  auth        : public
  status      : ready

[GET] /public/product-groups
  domain      : product_group
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + listPublicProductGroups
  auth        : public
  status      : ready
  query       : q?, category_id?, brands?, status?, spec_filters?, sort?, page?, page_size?

[POST] /public/product-groups/:slug/view
  domain      : product_group
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + recordPublicProductGroupView
  auth        : public
  status      : ready

[GET] /public/product-groups/:slug
  domain      : product_group
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + getPublicProductGroupDetail
  auth        : public
  status      : ready
  response    : `{ product_group, brand, images, variants, highlight_specs, shared_spec_groups, technical_documents }`; top-level `highlight_specs` contains group-level curated quick specs, and each variant item includes its own `highlight_specs` array.

[GET] /public/services
  domain      : service
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + listPublicServices
  auth        : public
  status      : ready
  response    : list items include `subtitle`, `when_to_contact`, `deliverables`, `typical_duration`, `sort_order`, `icon_key`, `image_file`.

[GET] /public/services/:slug
  domain      : service
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + getPublicServiceDetail
  auth        : public
  status      : ready
  response    : `{ service, related_product_groups }`; `service` includes `subtitle`, `description`, `content_html`, `when_to_contact`, `deliverables`, `typical_duration`, `sort_order`, `icon_key`, `image_file`, `seo_title`, `seo_description`.

[GET] /public/projects
  domain      : project
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + listPublicProjects
  auth        : public
  status      : ready
  response    : list items include `client_name` when available.

[GET] /public/projects/:slug
  domain      : project
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + getPublicProjectDetail
  auth        : public
  status      : ready
  response    : detail includes `client_name` and `content_html`.

[GET] /public/brands
  domain      : brand
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + listPublicBrands
  auth        : public
  status      : ready
  response    : list rows include `has_detail_page`; listing UI only links cards when this is true.

[GET] /public/brands/:slug
  domain      : brand_page
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + getPublicBrandDetail
  auth        : public
  status      : ready
  visibility  : brand must be active and not deleted; brand_page must be approved, published and not deleted
  response    :
    {
      brand: { id, name, slug, description, website_url, logo_file_id, logo_file }
      brand_page: {
        id, brand_id, title, excerpt, overview_title, overview_body,
        support_title, support_intro, support_items, support_image_file_id, support_image_file,
        hero_title_size, hero_excerpt_size, hero_eyebrow_color, hero_title_color, hero_excerpt_color,
        cta_title, cta_description, cta_button_label, cta_button_url,
        seo_title, seo_description, seo_og_image_file_id, seo_og_image_file
      }
      hero_banner: public banner summary | null
      verified_stats: Array<{ id, value, label, note, sort_order }>
      derived_categories: Array<{ id, name, slug, parent_id, product_count }>
      pinned_products: public product group list items[]
      sources: Array<{ id, title, source_type, url, file_id, file, description, sort_order }>
    }
  notes       : Stats missing source or not verified are hidden. Pinned products are hidden unless active, approved, published and belong to the same brand.
  errors      : 400 invalid slug | 404 missing published page or inactive/deleted brand

[GET] /public/page-contents/:slug
  domain      : page_content
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + getPublicPageContent
  auth        : public
  status      : ready

[GET] /public/banners
  domain      : banner
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + listPublicBanners
  auth        : public
  status      : ready
  query       : position?
  response    :
    {
      items: Array<{
        id: string
        position: string
        title: string
        description: string | null
        content_position: "left" | "center" | "right"
        title_size: "small" | "medium" | "large"
        title_color: string | null
        description_color: string | null
        image_file_id: string
        image_file: PublicFileSummary | null
        image_mobile_file_id: string | null
        image_mobile_file: PublicFileSummary | null
        link_type: "internal" | "external" | "anchor" | "none"
        link_target: string | null
        cta_buttons: Array<{ text: string, url: string, color?: string, text_color?: string, style?: "solid" | "outline" | "ghost" }> | null
        sort_order: number
      }>
      filters: { position: string | null }
    }

[GET] /public/files/:id
  domain      : file_metadata
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + getPublicFile
  auth        : public
  status      : ready

[POST] /public/contact-requests
  domain      : contact_request
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + createPublicContactRequest
  auth        : public
  status      : ready

[POST] /public/quote-requests
  domain      : quote_request
  surface     : public
  controller  : api/src/modules/public/public.controller.ts + createPublicQuoteRequest
  auth        : public
  status      : ready
```

Public visibility rules:

- `service`, `project`, and `page_content` must be active, not soft-deleted, `review_status = approved`, and `publish_status = published`.
- `brand` and `banner` must be active and not soft-deleted.
- Public file delivery is guarded by owning-entity visibility. The JSON contract exposes file `url`, not raw storage paths.

## 2. Gap analysis

Legend:

- `ready`: route + controller + usable flow are exposed.
- `partial`: exposed, but missing a critical contract piece.
- `foundation-only`: internal foundation service exists, but no exposed route/controller contract.
- `missing`: neither exposed route nor enough internal foundation surface for that action has been observed.

### 2.0 Banner

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/banners` with search, position, link_type, status, deleted_scope, and pagination filters. |
| detail | ready | Exposed via `GET /song-thanh/banners/:id`. |
| create | ready | Exposed via `POST /song-thanh/banners`; delegates to `banner/service.ts` and validates active file_metadata reference. |
| update | ready | Exposed via `PUT /song-thanh/banners/:id`; banner metadata fields only. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/banners/:id/archive`; soft-deletes the banner and its file_usage trace. |
| restore | ready | Exposed via `POST /song-thanh/banners/:id/restore`; restores the banner and recreates file_usage when the file is usable. |
| attach / detach relation | missing | No generic relation route exists. The current schema links banner to file_metadata through `image_file_id` only. |

### 2.1 Service

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/services`. |
| detail | ready | Exposed via `GET /song-thanh/services/:id`. |
| create | ready | Exposed via `POST /song-thanh/services`. |
| update | ready | Exposed via `PUT /song-thanh/services/:id`. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/services/:id/archive`. |
| restore | ready | Exposed via `POST /song-thanh/services/:id/restore`. |
| attach / detach relation | ready | Exposed for `service_product_group` attach, detach, restore. |

Action semantics snapshot:

```txt
action: list
  precondition   : authenticated Strapi admin; query params must satisfy page/page_size/deleted_scope/q validation
  side-effects   : none; read-only aggregation over service + active service_product_group count
  error mapping  : 400 (invalid query) | 401 (no admin user) | 500 (unknown)
  re-run safe    : yes

action: detail
  precondition   : authenticated Strapi admin; valid UUID; target service row must exist
  side-effects   : none; read-only assembly of service + service_product_group + product_group summary
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 404 (not found) | 500 (unknown)
  re-run safe    : yes

action: create
  precondition   : authenticated Strapi admin; JSON object body; foundation validation passes
  side-effects   : inserts service row; sets created_by/updated_by; may set approved_by when review_status=approved; may create file_usage rows for image_file_id and seo_og_image_file_id
  error mapping  : 400 (validation/domain error) | 401 (no admin user) | 404 (referenced row/file not found) | 409 (slug conflict) | 500 (unknown)
  re-run safe    : no

action: update
  precondition   : authenticated Strapi admin; valid UUID; JSON object body; active service row exists
  side-effects   : updates service row; sets updated_by; may set approved_by when review_status=approved; may soft-delete/create file_usage rows when file ids change
  error mapping  : 400 (validation/domain error) | 401 (no admin user) | 404 (service or referenced row/file not found) | 409 (slug conflict) | 500 (unknown)
  re-run safe    : no

action: archive
  precondition   : authenticated Strapi admin; valid UUID; active service row exists
  side-effects   : sets deleted_at and updated_by; soft-deletes related file_usage rows for image and og image; underlying table also has soft-delete workflow trigger
  error mapping  : 400 (invalid UUID/domain error) | 401 (no admin user) | 404 (active row not found) | 500 (unknown)
  re-run safe    : no

action: restore
  precondition   : authenticated Strapi admin; valid UUID; soft-deleted service row exists
  side-effects   : clears deleted_at and sets updated_by; recreates file_usage rows for stored image and og image
  error mapping  : 400 (invalid UUID/domain error) | 401 (no admin user) | 404 (deleted row not found) | 500 (unknown)
  re-run safe    : no

action: attach / detach relation
  precondition   : authenticated Strapi admin; valid UUIDs; attach/restore require service and product_group to be usable for business flow
  side-effects   : attach inserts service_product_group row; detach sets deleted_at on active association; restore clears deleted_at on deleted association; mutation responses reload relation summary counts
  error mapping  : 400 (invalid payload/domain error) | 401 (no admin user) | 404 (missing row/association) | 409 (already attached, soft-deleted relation must use restore, conflicting active relation) | 500 (unknown)
  re-run safe    : no
```

### 2.2 Project

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/projects`. |
| detail | ready | Exposed via `GET /song-thanh/projects/:id`. |
| create | ready | Exposed via `POST /song-thanh/projects`. |
| update | ready | Exposed via `PUT /song-thanh/projects/:id`. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/projects/:id/archive`. |
| restore | ready | Exposed via `POST /song-thanh/projects/:id/restore`. |
| attach / detach relation | ready | Exposed for `project_product_group` attach, detach, restore. |

Action semantics snapshot:

```txt
action: list
  precondition   : authenticated Strapi admin; query params must satisfy page/page_size/deleted_scope/q validation
  side-effects   : none; read-only aggregation over project + active project_product_group count
  error mapping  : 400 (invalid query) | 401 (no admin user) | 500 (unknown)
  re-run safe    : yes

action: detail
  precondition   : authenticated Strapi admin; valid UUID; target project row must exist
  side-effects   : none; read-only assembly of project + project_product_group + product_group summary
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 404 (not found) | 500 (unknown)
  re-run safe    : yes

action: create
  precondition   : authenticated Strapi admin; JSON object body; foundation validation passes
  side-effects   : inserts project row; sets created_by/updated_by; may set approved_by when review_status=approved; may create file_usage rows for image_file_id and seo_og_image_file_id
  error mapping  : 400 (validation/domain error) | 401 (no admin user) | 404 (referenced row/file not found) | 409 (slug conflict) | 500 (unknown)
  re-run safe    : no

action: update
  precondition   : authenticated Strapi admin; valid UUID; JSON object body; active project row exists
  side-effects   : updates project row; sets updated_by; may set approved_by when review_status=approved; may soft-delete/create file_usage rows when file ids change
  error mapping  : 400 (validation/domain error) | 401 (no admin user) | 404 (project or referenced row/file not found) | 409 (slug conflict) | 500 (unknown)
  re-run safe    : no

action: archive
  precondition   : authenticated Strapi admin; valid UUID; active project row exists
  side-effects   : sets deleted_at and updated_by; soft-deletes related file_usage rows for image and og image; underlying table also has soft-delete workflow trigger
  error mapping  : 400 (invalid UUID/domain error) | 401 (no admin user) | 404 (active row not found) | 500 (unknown)
  re-run safe    : no

action: restore
  precondition   : authenticated Strapi admin; valid UUID; soft-deleted project row exists
  side-effects   : clears deleted_at and sets updated_by; recreates file_usage rows for stored image and og image
  error mapping  : 400 (invalid UUID/domain error) | 401 (no admin user) | 404 (deleted row not found) | 500 (unknown)
  re-run safe    : no

action: attach / detach relation
  precondition   : authenticated Strapi admin; valid UUIDs; attach/restore require project and product_group to be usable for business flow
  side-effects   : attach inserts project_product_group row; detach sets deleted_at on active association; restore clears deleted_at on deleted association; mutation responses reload relation summary counts
  error mapping  : 400 (invalid payload/domain error) | 401 (no admin user) | 404 (missing row/association) | 409 (already attached, soft-deleted relation must use restore, conflicting active relation) | 500 (unknown)
  re-run safe    : no
```

### 2.3 Product group

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/product-groups` with category/brand/workflow/deleted filters. |
| detail | ready | Exposed via `GET /song-thanh/product-groups/:id`; returns parent row plus dependency counts. |
| create | ready | Exposed via `POST /song-thanh/product-groups`; delegates to `product-group/service.ts` and validates that `category_id` is a level-2 category under an active level-1 parent. Brand remains an independent relation on `product_group`. |
| update | ready | Exposed via `PUT /song-thanh/product-groups/:id`; parent fields only. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/product-groups/:id/archive`; blocks when active variant/document/image/service/project/quote dependencies exist. |
| restore | ready | Exposed via `POST /song-thanh/product-groups/:id/restore`; restores a soft-deleted parent row when state allows it. |
| highlight specs | ready | Exposed via `/song-thanh/product-groups/:id/highlight-specs` for list/create/update/reorder/archive plus `/highlight-spec-suggestions`; stores curated public quick specs in `product_highlight_spec` while preserving optional source trace to `product_spec`, `variant_spec`, or `variant_attribute`. |
| attach / detach relation | foundation-only | Tag/service/project relation foundations remain internal or exposed indirectly via service/project routes; no child relation route was added to `product_group` in the parent slice. |

Price-summary note:

- `product-group/service.ts#getProductGroupPublicPriceSummary(...)` exists as a foundation helper only. It is not exposed on the parent admin list/detail contract in this slice.

### 2.4 Product variant

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/product-variants` with group/status/workflow/price/deleted filters. |
| detail | ready | Exposed via `GET /song-thanh/product-variants/:id`; returns variant row plus active quote item dependency count. |
| create | ready | Exposed via `POST /song-thanh/product-variants`; delegates to `product-variant/service.ts`. SKU may be omitted and backend defaults workflow/status values when they are not provided. |
| update | ready | Exposed via `PUT /song-thanh/product-variants/:id`; variant fields only. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/product-variants/:id/archive`; blocks when active `quote_item` rows reference the variant. |
| restore | ready | Exposed via `POST /song-thanh/product-variants/:id/restore`; restores a soft-deleted variant when its parent product group is usable. |
| variant attributes | ready | Exposed via `GET/POST/PUT/POST archive` under `/song-thanh/product-variants/:id/attributes`; used by the product detail workspace for free-form variant specs. |
| attach / detach relation | foundation-only | Spec groups and specs remain foundation-only. Variant attributes now have a scoped child route under `product_variant`. |

### 2.5 Technical document

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/technical-documents` with document type, product group, optional product variant, file, public flag, status, and deleted filters. |
| detail | ready | Exposed via `GET /song-thanh/technical-documents/:id`; returns the document metadata row plus file usage count and optional product variant context. |
| create | ready | Exposed via `POST /song-thanh/technical-documents`; delegates to `technical-document/service.ts` and validates product group/file references plus optional variant-group consistency. |
| update | ready | Exposed via `PUT /song-thanh/technical-documents/:id`; metadata fields only. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/technical-documents/:id/archive`; soft-deletes the document and its file_usage trace. |
| restore | ready | Exposed via `POST /song-thanh/technical-documents/:id/restore`; restores the document and recreates file_usage when its product group and file are usable. |
| attach / detach relation | foundation-only | No separate relation route exists. The current schema links `technical_document` directly by `product_group_id`, optional `product_variant_id`, and `file_id` on the row. |

Unsupported-field note:

- `technical_document` now supports nullable `product_variant_id`, but still has no `slug`, `description`, `review_status`, or `publish_status`, so those fields are not part of this admin contract.
- The schema has a simple `version` text field, but this slice does not add version history or binary document management.

### 2.6 Contact Workbench

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/contacts` with status, assignee, date, search, and deleted-scope filters. |
| detail | ready | Exposed via `GET /song-thanh/contacts/:id`; returns read-only customer content plus internal notes and assignee options. |
| create | missing | No admin-created contact route is exposed; contact records are expected to come from the public website form. |
| update customer content | missing | Original fields such as `full_name`, `phone`, `email`, `company_name`, and `message` stay read-only in admin. |
| update status | ready | Exposed via `PUT /song-thanh/contacts/:id/status`; accepts only the schema enum `new/in_progress/done/spam/invalid`. |
| assign | ready | Exposed via `PUT /song-thanh/contacts/:id/assignee`; validates non-null values against Strapi admin users. |
| create internal note | ready | Exposed via `POST /song-thanh/contacts/:id/internal-notes`; persists `contact_internal_note.note_text` with `added_by` from the current Strapi admin. |
| archive / soft-delete | missing | No contact archive route is exposed in this slice. `deleted_scope` is read-only filtering over existing `deleted_at`. |
| restore | missing | No contact restore route is exposed in this slice. |

Unsupported-field note:

- `contact_request` has no `subject`, so the admin UI renders the title column as empty instead of inventing a field.
- No CRM pipeline fields are exposed: `customer_account_id`, `pipeline_stage`, `deal_value`, `lead_score`, `marketing_tags`, `email_thread`, `priority_score`, and `sla_due_at` are outside schema and contract.
- Public contact submission is not part of this admin slice.

### 2.6A Customer Profile Workbench

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/customers` with search, source-kind, deleted-scope, and pagination filters. |
| detail | ready | Exposed via `GET /song-thanh/customers/:id`; returns the `customer_profile` row plus derived interaction summary, timeline, related contacts, and related quotes. |
| create | ready | Exposed via `POST /song-thanh/customers`; creates only the standalone customer profile row. |
| update profile | ready | Exposed via `PUT /song-thanh/customers/:id`; updates only `customer_profile.full_name`, `phone`, `email`, and `company_name`. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/customers/:id/archive`; only archives the customer profile row. |
| restore | ready | Exposed via `POST /song-thanh/customers/:id/restore`; restores the archived customer profile row. |
| merge / dedupe | missing | No manual merge route, duplicate resolution wizard, or conflict queue exists in this slice. |
| update original contact / quote content | missing | Linked `contact_request` and `quote_request` rows remain source events and stay unchanged from this workbench. |

Unsupported-field note:

- `customer_profile` intentionally has no `address`, `pipeline_stage`, `deal_value`, `lead_score`, `marketing_tags`, or CRM account/deal fields in this slice.
- New public contact and quote submissions can be linked to `customer_profile`, but the original customer-submitted records remain the source of interaction history.
- This workbench is additive. It does not replace Contact Workbench or Quote Workbench.

### 2.7 Quote Workbench

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/quotes` with status, assignee, product group, product variant, date, search, and deleted-scope filters. |
| detail | ready | Exposed via `GET /song-thanh/quotes/:id`; returns read-only customer content, read-only quote items, internal notes, and assignee options. |
| create | missing | No admin-created quote route is exposed; quote records are expected to come from the public website quote form. |
| update customer content | missing | Original fields such as `full_name`, `phone`, `email`, `company_name`, `address`, and `message` stay read-only in admin. |
| update quote items | missing | Quote items are read-only in this slice. No item create/update/delete route exists. |
| update status | ready | Exposed via `PUT /song-thanh/quotes/:id/status`; accepts only the schema enum `new/in_progress/done/spam/invalid`. |
| assign | ready | Exposed via `PUT /song-thanh/quotes/:id/assignee`; validates non-null values against Strapi admin users. |
| create internal note | ready | Exposed via `POST /song-thanh/quotes/:id/internal-notes`; persists `quote_internal_note.note_text` with `added_by` from the current Strapi admin. |
| archive / soft-delete | missing | No quote archive route is exposed in this slice. `deleted_scope` is read-only filtering over existing `deleted_at`. |
| restore | missing | No quote restore route is exposed in this slice. |

Unsupported-field note:

- `quote_request` has no price, total, cart, checkout, order, invoice, or payment fields, so the admin contract exposes none of those concepts.
- `quote_item` has no snapshot columns in the current schema. The admin read model returns joined product group and variant labels for display only.
- Public quote submission and quote item mutation are not part of this admin slice.

### 2.8 Website Settings

| action | status | notes |
| --- | --- | --- |
| read singleton | ready | Exposed via `GET /song-thanh/website-settings`; returns active `company_info` or `settings: null` before the first save. |
| update singleton | ready | Exposed via `PUT /song-thanh/website-settings`; creates the first singleton or updates the active singleton only. |
| list social links | ready | Exposed via `GET /song-thanh/website-settings/social-links` with `deleted_scope`. |
| create social link | ready | Exposed via `POST /song-thanh/website-settings/social-links`; validates URL and status. |
| update social link | ready | Exposed via `PUT /song-thanh/website-settings/social-links/:id`; only active rows are editable. |
| archive social link | ready | Exposed via `POST /song-thanh/website-settings/social-links/:id/archive`; sets `deleted_at`, with schema trigger setting status inactive. |
| restore social link | ready | Exposed via `POST /song-thanh/website-settings/social-links/:id/restore`; clears `deleted_at`, with schema trigger setting status active. |

Unsupported-field note:

- Current `company_info` has no `company_name`, `short_name`, `tax_code`, `phone`, `working_hours`, `google_map_url`, `seo_title`, `seo_description`, or company-level `status`.
- The admin contract uses only confirmed fields: `display_name`, `legal_name`, `hotline`, `email`, `address`, `map_embed_code`, `working_hours_from`, `working_hours_to`, `logo_file_id`, and `favicon_file_id`.
- Logo and favicon are UUID inputs only. No file picker, menu builder, page editor, banner manager, theme builder, custom CSS, or custom JavaScript setting is part of this slice.

### 2.9 Menu Manager

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/menus`; supports search, position, status, deleted_scope, and pagination. |
| detail | ready | Exposed via `GET /song-thanh/menus/:id`; returns menu plus item tree and flat item list. |
| create | ready | Exposed via `POST /song-thanh/menus`; creates one menu for a unique `position`. |
| update | ready | Exposed via `PUT /song-thanh/menus/:id`; updates active menu name, position, and status. |
| archive / soft-delete | ready | Exposed for menu via `POST /song-thanh/menus/:id/archive` and for item via `POST /song-thanh/menu-items/:itemId/archive`. |
| restore | ready | Exposed for menu via `POST /song-thanh/menus/:id/restore` and for item via `POST /song-thanh/menu-items/:itemId/restore`. |
| attach / detach relation | ready | Parent-child changes are handled by `parent_id` update and reorder payload; no separate relation table exists. |

Menu-specific note:

- The current schema supports `menu.position` (`header`, `footer`, `mobile`) instead of prompt-style `code` / `location`.
- Menu item fields are `title`, `link_type`, `link_target`, `sort_order`, `status`, and `parent_id`; no `label`, `url`, `target`, `rel`, `icon_file_id`, page selector, or page/content relation exists in schema.
- Drag-drop is not exposed as a separate contract. Admin UI uses the real reorder route through move up/down controls and explicit sort order.
- Public navigation rendering is out of scope for this admin slice.

### 2.10 Page Content

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/page-contents`; supports search, review_status, publish_status, deleted_scope, and pagination. |
| detail | ready | Exposed via `GET /song-thanh/page-contents/:id`; returns the full `page_content` row for editor screens. |
| create | ready | Exposed via `POST /song-thanh/page-contents`; validates title, slug, workflow statuses, and file references. |
| update | ready | Exposed via `PUT /song-thanh/page-contents/:id`; updates active rows only and keeps review/publish statuses separate. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/page-contents/:id/archive`; sets `deleted_at` and soft-deletes active file_usage references. |
| restore | ready | Exposed via `POST /song-thanh/page-contents/:id/restore`; clears `deleted_at` and recreates file_usage references for current file IDs. |
| attach / detach relation | missing | No relation table is part of the Page Content slice. File references are direct UUID fields with internal file_usage sync. |

Page Content-specific note:

- The current schema supports simple content fields only: `title`, `slug`, `excerpt`, `content_html`, file IDs, SEO fields, and separate `review_status` / `publish_status`.
- `featured_image_file_id` and `seo_og_image_file_id` are UUID inputs only. No file picker is part of this contract.
- No banner manager, page builder, or editor-side preview route is exposed in this slice.
- Public slug delivery is exposed separately at `GET /public/page-contents/:slug` for approved + published rows only.

### 2.10A News Category

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/news-categories`; supports `q` and `deleted_scope` (`active`, `deleted`, `all`; default `active`). |
| detail | ready | Exposed via `GET /song-thanh/news-categories/:id`; returns one `news_category` row for editor screens. |
| create | ready | Exposed via `POST /song-thanh/news-categories`; validates name, slug, unique slug, and sort order. |
| update | ready | Exposed via `PUT /song-thanh/news-categories/:id`; updates active rows only. |
| archive / soft-delete | ready | Exposed via `DELETE /song-thanh/news-categories/:id`; sets `deleted_at` instead of hard-deleting. |
| restore | ready | Exposed via `POST /song-thanh/news-categories/:id/restore`; clears `deleted_at`. |
| attach / detach relation | missing | News categories are referenced by nullable `page_content.news_category_id`; no separate relation table exists. |

News Category-specific note:

- The current schema keeps the category surface intentionally small: `name`, `slug`, `sort_order`, `created_at`, `updated_at`, and `deleted_at`.
- Public news categories are exposed by `GET /public/news-categories` and archived categories are excluded.
- `page_content.news_category_id` is meaningful for `content_type = news`; articles keep the nullable reference even if a category is later archived.

### 2.11 Import

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/import-batches`; supports `deleted_scope` so the admin can switch between active batches, archived history, or all. |
| detail | ready | Exposed via `GET /song-thanh/import-batches/:id`; batch review subviews are also exposed. |
| create | ready | Exposed via `POST /song-thanh/import-batches/upload` for real workbook upload and `POST /song-thanh/import-batches/intake` for advanced backend-path intake; both create or reuse source file metadata, create preview-only `import_batch`, persist selected row ranges, and return workbook preview plus suggested column mapping without staging yet. Preview payload may also surface a recognized saved mapping profile when the workbook header signature matches a familiar file template. |
| update | partial | Exposed via `POST /song-thanh/import-batches/:id/confirm-mapping` for explicit column mapping confirmation before staging, and `POST /song-thanh/import-batches/:id/review-transition` for pending-row review updates and batch review-state transition. Mapping confirmation may also save or update a reusable mapping profile for later recognized-file reuse. |
| delete | ready | Exposed via `DELETE /song-thanh/import-batches/:id` for non-applied batches only; removes one batch, its staging/conflict/mapping children, and cleans up the uploaded source workbook when it becomes orphaned. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/import-batches/:id/archive` for applied or cancelled batches; hides the batch from the default working list by setting `deleted_at` while preserving audit/apply history. |
| restore | ready | Exposed via `POST /song-thanh/import-batches/:id/restore` to bring one archived batch back into the default working list. |
| attach / detach relation | missing | Canonical attach/detach relation surface is not implemented as a route contract. |

Import-specific note:

- Read-only review routes are now exposed for pending product groups, pending variants, conflicts, and readiness.
- Intake preview mutation is now exposed via `POST /song-thanh/import-batches/upload` for browser workbook upload and `POST /song-thanh/import-batches/intake` for advanced backend-path intake.
- Intake/detail preview may now return `suggested_mapping`, `suggested_mapping_source`, and `recognized_profile` so the admin can choose between a saved familiar-file profile, the current system suggestion, or manual mapping.
- Mapping confirmation + staging mutation is now exposed via `POST /song-thanh/import-batches/:id/confirm-mapping`; it also accepts optional `save_mapping_profile` and `mapping_profile_name` so a confirmed column layout can be reused later.
- Conflict-resolution mutation is now exposed via `POST /song-thanh/import-conflicts/:id/resolve`.
- Review/transition mutation is now exposed via `POST /song-thanh/import-batches/:id/review-transition`.
- Apply mutation is now exposed via `POST /song-thanh/import-batches/:id/apply`.
- Delete mutation is now exposed via `DELETE /song-thanh/import-batches/:id` for non-applied batches only.
- Archive/restore mutations are now exposed via `POST /song-thanh/import-batches/:id/archive` and `POST /song-thanh/import-batches/:id/restore` so applied batches can move out of the default working list without losing history.
- Identifier prerequisites now support deterministic fallback identifiers. Source/reviewer values still win; when `external_code` / `sku` are still missing, the current import admin flow previews fallback values on pending-row reads and persists them during `review-transition` before readiness validation. `model_code` is never auto-generated.
- Variant public pricing is now carried at `pending_variant` / `product_variant` level via `public_price_mode` (`public_price` or `contact_for_quote`) and `public_price_amount`. Intake defaults missing price columns to `contact_for_quote`; valid workbook price cells become `public_price`; invalid or non-positive workbook prices open `data_conflict` rows instead of becoming reviewer-usable `contact_for_quote` decisions. On safe rerun remap, mapped pending variants with invalid workbook price placeholders are backfilled from the current official variant pricing so parse errors cannot wipe existing public prices.
- Reimport of already-applied data now attempts deterministic remap/reuse instead of blindly re-entering the create path: intake backfills `mapped_official_id` from existing import identity (`import_mapping`) and official variant identifiers when safe; `review-transition` also syncs current-batch `import_mapping` rows with decision `updated_existing` for approved mapped rows so apply can use the update path.
- Taxonomy review on pending product groups now reuses the existing `review-transition` route: reviewers may submit `pending_product_groups[].category_id` with an official `product_category.id`; the service validates that taxonomy identity and persists the authoritative `product_category.name` into `pending_product_group.category_name` for later apply validation.
- Normal apply no longer requires the admin to manually bootstrap taxonomy first. During `POST /song-thanh/import-batches/:id/apply`, the service now auto-reuses or creates missing official `Danh mục chính -> Danh mục con` rows from approved pending product groups when that lineage is safe and unambiguous. The explicit `taxonomy-baseline-bootstrap` route remains available as a privileged/manual compatibility surface.
- Import has a review/apply lifecycle that does not map 1:1 to generic CRUD. The canonical matrix above is only a coarse snapshot of the currently exposed contract.
- Data export / export batch generation is not exposed in the current API contract. Until a real export-batch route is documented, the admin may provide an immediate browser download under `Nhập dữ liệu > Lô xuất` by reading existing list endpoints such as `GET /song-thanh/product-groups`, `GET /song-thanh/product-variants`, `GET /song-thanh/product-categories`, `GET /song-thanh/brands`, and `GET /song-thanh/technical-documents` with their documented filters. This quick download must not call a synthetic export endpoint, create file metadata, or claim that the file is saved in `Tệp`.

Action semantics snapshot:

```txt
action: list
  precondition   : authenticated Strapi admin; query params must satisfy page/page_size/deleted_scope/status/q validation
  side-effects   : none; read-only aggregation over import_batch
  error mapping  : 400 (invalid query) | 401 (no admin user) | 500 (unknown)
  re-run safe    : yes

action: detail
  precondition   : authenticated Strapi admin; valid UUID; target import_batch row must exist
  side-effects   : none; read-only assembly of import_batch + summary counts over raw_data, pending rows, conflicts, resolutions, mappings, error logs; when the batch is still in preview-only state the response may also include `suggested_mapping`, `suggested_mapping_source`, and `recognized_profile`
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 404 (not found) | 500 (unknown)
  re-run safe    : yes

action: intake
  precondition   : authenticated Strapi admin; valid local .xlsx workbook path; optional row_ranges must be valid when provided
  side-effects   : creates or reuses file_metadata for the source workbook path; creates preview-only import_batch; persists selected row ranges and workbook metadata; returns detected columns, sample rows, suggested mapping defaults, suggested mapping source, and a recognized-profile hint when the workbook header signature matches a saved profile; does not create raw_data, pending rows, or conflicts yet; does not apply
  error mapping  : 400 (invalid request / invalid workbook / invalid subset) | 401 (no admin user) | 404 (source workbook not found) | 409 (conflicting stored file metadata state) | 500 (unexpected failure)
  re-run safe    : no

action: confirm mapping
  precondition   : authenticated Strapi admin; valid UUID; target import_batch row must exist; current batch must still be in preview-only state; mapping payload must assign required single columns for main category, sub category, product group, and product variant
  side-effects   : re-reads the original workbook using the stored row-range selection; persists confirmed column_mapping on import_batch; appends raw_data rows; creates pending_product_group, pending_variant, and data_conflict rows; optionally creates or updates a reusable `import_mapping_profile` when `save_mapping_profile=true`; stores `pending_product_group.main_category_name` alongside `category_name` so taxonomy apply can resolve `Danh mục chính -> Danh mục con`; pending variants default to `public_price_mode=contact_for_quote` / `public_price_amount=null` unless a mapped price column yields a valid positive integer; invalid workbook prices create `invalid_public_price` conflicts instead of becoming public prices; batch status moves to `in_review`
  error mapping  : 400 (invalid UUID/request/workbook mapping) | 401 (no admin user) | 404 (batch not found) | 409 (batch already staged / batch already applied / conflicting workbook state) | 500 (unexpected failure)
  re-run safe    : no

action: pending staging read
  precondition   : authenticated Strapi admin; valid UUID; batch must exist; query params must satisfy page/page_size/deleted_scope/status/q validation
  side-effects   : none; read-only listing of pending_product_group or pending_variant rows for the batch with lightweight summaries; pending variant rows now expose `public_price_mode` and `public_price_amount`; responses may preview deterministic fallback `external_code` / `sku` values when current stored fields are still null; unresolved duplicate-conflict rows are tolerated at read time so preview/list routes do not fail before conflict resolution
  error mapping  : 400 (invalid UUID/query) | 401 (no admin user) | 404 (batch not found) | 500 (unknown)
  re-run safe    : yes

action: taxonomy baseline bootstrap
  precondition   : authenticated Strapi admin; valid UUID; target import_batch row must exist; current batch raw_data must expose usable taxonomy lineage
  side-effects   : derives a minimal official `product_category` baseline from current batch raw_data lineage (`Danh mục chính` -> `Danh mục con`); reuses exact-name active categories when safe; creates missing root/leaf categories through the existing product-category foundation service; returns category ids for current batch review assignment
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 404 (batch not found) | 409 (ambiguous existing taxonomy / unsafe parent mismatch / slug conflict / unusable lineage) | 500 (unknown)
  re-run safe    : yes

action: conflict read
  precondition   : authenticated Strapi admin; valid UUID; batch must exist; query params must satisfy page/page_size/deleted_scope/status/q validation
  side-effects   : none; read-only listing of data_conflict rows plus latest active conflict_resolution snapshot when present
  error mapping  : 400 (invalid UUID/query) | 401 (no admin user) | 404 (batch not found) | 500 (unknown)
  re-run safe    : yes

action: conflict resolution
  precondition   : authenticated Strapi admin; valid UUID; target data_conflict row must exist; request decision must be one of the current conflict_resolution decisions
  side-effects   : creates conflict_resolution row; syncs data_conflict status via current foundation semantics; does not apply
  error mapping  : 400 (invalid UUID/request) | 401 (no admin user) | 404 (conflict not found) | 500 (unknown)
  re-run safe    : no

action: review transition
  precondition   : authenticated Strapi admin; valid UUID; target import_batch row must exist; request must include target_status; pending-row updates must belong to the batch; when `pending_product_groups[].category_id` is supplied it must be a usable official `product_category.id`
  side-effects   : updates pending_product_group / pending_variant review fields through current staging foundations; pending variant review payload may now mutate `public_price_mode` and `public_price_amount`, where `public_price` requires a positive integer amount, `contact_for_quote` clears the effective amount, and `public_price_amount` alone is rejected when the current/default mode is still `contact_for_quote`; when `pending_product_groups[].category_id` is supplied, validates that official taxonomy row and persists its authoritative `name` into `pending_product_group.category_name`; persists deterministic fallback identifiers for active pending rows only when their current fields are still missing and no source/reviewer value exists; backfills safe reimport remap `mapped_official_id` values and ensures batch-local `import_mapping` rows with decision `updated_existing` exist for approved mapped rows; transitions import_batch into a review status through foundation service; when target_status=ready_to_apply, runs current apply validation and rolls back on failure
  error mapping  : 400 (invalid UUID/request) | 401 (no admin user) | 404 (batch or pending row not found) | 409 (invalid transition / readiness validation failure / unmet prerequisites) | 500 (unknown)
  re-run safe    : no

action: readiness
  precondition   : authenticated Strapi admin; valid UUID; batch must exist
  side-effects   : none; read-only validation snapshot via validateImportBatchReadyForApply(...) without calling applyImportBatch(...)
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 404 (batch not found) | 500 (unknown)
  re-run safe    : yes

action: apply
  precondition   : authenticated Strapi admin; valid UUID; batch must exist; current apply gates from applyImportBatch(...) must pass
  side-effects   : first reuses or creates missing official `Danh mục chính -> Danh mục con` rows from approved pending product groups when lineage is safe; then writes official product_group/product_variant rows through current apply orchestration; writes import_mapping rows when new official rows are created; marks pending rows applied; marks import_batch applied; persists import_error_log when apply fails
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 404 (batch not found) | 409 (invalid current apply state / already applied / readiness gate failure / apply conflict) | 500 (unexpected failure)
  re-run safe    : no

action: archive
  precondition   : authenticated Strapi admin; valid UUID; batch must exist; batch should already be `applied` or `cancelled`; batch must not already be archived
  side-effects   : sets `import_batch.deleted_at`; keeps applied history, pending/import traces, and official product data untouched; batch disappears from the default `deleted_scope=active` list
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 404 (batch not found) | 409 (batch still active / batch already archived) | 500 (unexpected failure)
  re-run safe    : no

action: restore
  precondition   : authenticated Strapi admin; valid UUID; batch must exist; batch must already be archived
  side-effects   : clears `import_batch.deleted_at`; batch returns to the default working list
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 404 (batch not found) | 409 (batch is not archived) | 500 (unexpected failure)
  re-run safe    : no
```

### 2.12 File

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/files`. |
| detail | ready | Exposed via `GET /song-thanh/files/:id`. |
| usage detail | ready | Exposed via `GET /song-thanh/files/:id/usages` and `GET /song-thanh/file-usages/:usageId`. |
| create metadata / upload | ready | Exposed via `POST /song-thanh/files` for metadata intake and `POST /song-thanh/files/upload` for local file-library binary upload. |
| download | ready | Exposed via `GET /song-thanh/files/:id/download`; streams active local file-library files and import source files under import-workbooks as authenticated admin attachments. |
| update | missing | No update route is exposed because the current schema/foundation scope has no file metadata update flow. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/files/:id/archive`; server blocks archive when active `file_usage` rows exist. |
| restore | ready | Exposed via `POST /song-thanh/files/:id/restore`. |
| attach / detach relation | foundation-only | File usage attach/detach remains internal through domain services via `createFileUsage(...)` and `softDeleteFileUsage(...)`; no generic admin mutation route is exposed. |

File response shapes:

```txt
file_metadata row:
  id: UUID
  original_filename: string
  stored_path: string
  file_size: number
  mime_type: string
  storage_location: "local" | "r2" | "other"
  uploaded_by: number | null
  is_orphan: boolean
  created_at: timestamp
  updated_at: timestamp
  deleted_at: timestamp | null

file_usage row:
  id: UUID
  file_id: UUID
  entity_type: string
  entity_id: UUID
  field_name: string
  created_at: timestamp
  updated_at: timestamp
  deleted_at: timestamp | null

GET /song-thanh/files response:
  {
    items: Array<file_metadata row + { active_usage_count: number }>,
    pagination: { page, page_size, total, page_count },
    filters: { q, deleted_scope, is_orphan, storage_location, entity_type, entity_id, usage_group }
  }

GET /song-thanh/files/usage-records response:
  {
    items: Array<{
      entity_type: string,
      entity_id: UUID,
      entity_label: string,
      usage_group: "product_image" | "brand_logo" | "banner" | "technical_document" | "import_file" | "website_config" | "other",
      file_count: number,
      usage_count: number,
      latest_usage_at: timestamp | null,
      preview_file: {
        id: UUID,
        original_filename: string,
        mime_type: string
      } | null
    }>,
    pagination: { page, page_size, total, page_count },
    filters: { q, entity_type, usage_group }
  }

GET /song-thanh/files/:id response:
  {
    file: file_metadata row,
    usage_counts: { active: number, deleted: number }
  }

GET /song-thanh/files/:id/preview response:
  binary image stream for authenticated admin preview only

GET /song-thanh/files/:id/download response:
  binary attachment stream for authenticated admin download only

GET /song-thanh/files/:id/usages response:
  {
    file: file_metadata row,
    usages: file_usage row[],
    usage_counts: { active: number, deleted: number },
    filters: { deleted_scope }
  }

GET /song-thanh/file-usages/:usageId response:
  {
    usage: file_usage row,
    file: file_metadata row
  }

POST /song-thanh/files request:
  {
    original_filename: string,
    stored_path: string,
    file_size: number,
    mime_type: string,
    storage_location: "local" | "r2" | "other",
    is_orphan?: boolean
  }

POST /song-thanh/files response:
  same as GET /song-thanh/files/:id

POST /song-thanh/files/upload request:
  multipart/form-data with:
    file: binary file
    purpose?: "product_image" | "brand_logo" | "banner" | "technical_document" | "import_file" | "website_config" | "other"

POST /song-thanh/files/upload response:
  same as GET /song-thanh/files/:id
```

Action semantics snapshot:

```txt
action: list
  precondition   : authenticated Strapi admin; query params must satisfy page/page_size/deleted_scope/q/is_orphan/storage_location/entity_type/entity_id/usage_group validation
  side-effects   : none; read-only aggregation over file_metadata + active file_usage count
  notes           : preview_file is the representative active file for opening the detail drawer; image files are preferred for thumbnail preview, but PDF/Word/Excel/CSV files are returned when no image exists for that grouped usage record
  error mapping   : 400 (invalid query) | 401 (no admin user) | 403 (missing file.read) | 500 (unknown)
  re-run safe    : yes

action: usage-record list
  precondition   : authenticated Strapi admin; query params must satisfy page/page_size/q/entity_type/usage_group validation
  side-effects   : none; read-only aggregation over active file_usage grouped by entity
  error mapping  : 400 (invalid query) | 401 (no admin user) | 403 (missing file.read) | 500 (unknown)
  re-run safe    : yes

action: detail / usage detail
  precondition   : authenticated Strapi admin; valid UUID; target file_metadata or file_usage row must exist
  side-effects   : none
  error mapping  : 400 (invalid UUID/query) | 401 (no admin user) | 403 (missing file.read) | 404 (file/usage not found) | 500 (unknown)
  re-run safe    : yes

action: preview / download
  precondition   : authenticated admin; valid UUID; active local file_metadata row exists; resolved file path must stay inside an allowed storage root and be readable; preview requires image MIME and file-library storage; download allows file-library storage plus purpose=import_file rows under import-workbooks
  side-effects   : none
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 403 (missing file.read) | 404 (file not found, archived, non-local, unreadable, or invalid storage path) | 500 (unknown)
  re-run safe    : yes

action: create metadata / upload
  precondition   : authenticated admin; metadata route requires JSON body with original_filename, stored_path, file_size, mime_type, storage_location; upload route requires multipart file and optional purpose
  side-effects   : metadata route inserts file_metadata only; upload route stores the uploaded file under local file-library storage root and inserts file_metadata
  error mapping  : 400 (invalid body/domain validation) | 401 (no admin user) | 403 (missing file.create) | 409 (stored_path already in use) | 500 (unknown)
  re-run safe    : no

action: archive
  precondition   : authenticated Strapi admin; valid UUID; active file_metadata row exists; active file_usage count is 0
  side-effects   : sets file_metadata.deleted_at and is_orphan=true
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 403 (missing file.archive) | 404 (active file not found) | 409 (active file_usage references still exist) | 500 (unknown)
  re-run safe    : no

action: restore
  precondition   : authenticated Strapi admin; valid UUID; soft-deleted file_metadata row exists
  side-effects   : clears file_metadata.deleted_at and recalculates is_orphan from active usage
  error mapping  : 400 (invalid UUID) | 401 (no admin user) | 403 (missing file.restore) | 404 (file not found) | 409 (file is not soft-deleted) | 500 (unknown)
  re-run safe    : no
```

### 2.13 Redirect

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/redirects` with search, redirect_type, status, deleted_scope, and pagination filters. |
| detail | ready | Exposed via `GET /song-thanh/redirects/:id`. |
| create | ready | Exposed via `POST /song-thanh/redirects`; delegates to `redirect-rule/service.ts` and validates paths, type, status, unique from_path, self redirect, and redirect loop. |
| update | ready | Exposed via `PUT /song-thanh/redirects/:id`; redirect record fields only. |
| archive / soft-delete | ready | Exposed via `POST /song-thanh/redirects/:id/archive`; soft-deletes the redirect_rule row. |
| restore | ready | Exposed via `POST /song-thanh/redirects/:id/restore`; restores the redirect_rule row after loop guard. |
| attach / detach relation | missing | No relation table or relation route exists for redirect_rule. |

### 2.14 Audit Log

| action | status | notes |
| --- | --- | --- |
| list | ready | Exposed via `GET /song-thanh/audit-logs` with q, actor_id, action, entity_type, entity_id, created_from, created_to, and pagination filters. |
| detail | ready | Exposed via `GET /song-thanh/audit-logs/:id` with old_value, new_value, changed_fields, ip_address, and user_agent. |
| create | missing | Intentionally not exposed. Audit Log admin is read-only. |
| update | missing | Intentionally not exposed. Audit Log admin is read-only. |
| archive / soft-delete | missing | Intentionally not exposed. Audit Log admin is read-only. |
| restore | missing | Intentionally not exposed. Audit Log admin is read-only. |
| export / replay / rollback | missing | Not supported by schema/foundation and not part of this slice. |

### 2.15 Other supporting domains

Supporting-domain route surface snapshot in current code:

| domain | list | detail | create | update | archive | restore | attach / detach relation | notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| brand | ready | ready | ready | ready | ready | ready | missing | Admin integration exposes list/detail/create/update/archive/restore. |
| product_category | ready | ready | ready | ready | ready | ready | missing | Admin integration exposes list/detail/create/update/archive/restore; import-scoped bootstrap route remains separate. |
| customer_profile | ready | ready | ready | ready | ready | ready | ready | Customer Workbench exposes list/detail/create/update/archive/restore; related contact/quote history is read-only and derived from linked source events. |
| contact_request | ready | ready | missing | partial | missing | missing | ready | Contact Workbench exposes list/detail, status update, assignee update, and internal note creation; no admin-created contact or archive/restore route. |
| quote_request | ready | ready | missing | partial | missing | missing | ready | Quote Workbench exposes list/detail, status update, assignee update, internal note creation, and read-only quote items; no admin-created quote or quote item mutation route. |
| company_info | ready | ready | missing | ready | missing | missing | ready | Website Settings exposes singleton read/update through `GET/PUT /song-thanh/website-settings`; logo/favicon file_usage sync is internal. |
| company_social_link | ready | missing | ready | ready | ready | ready | missing | Website Settings exposes social-link list/create/update/archive/restore under `/song-thanh/website-settings/social-links`. |
| menu | ready | ready | ready | ready | ready | ready | missing | Menu Manager exposes list/detail/create/update/archive/restore under `/song-thanh/menus`; `position` is unique. |
| menu_item | ready | missing | ready | ready | ready | ready | ready | Menu Manager exposes item create/update/reorder/archive/restore; tree relation uses `parent_id` in the same `menu_id`. |
| page_content | ready | ready | ready | ready | ready | ready | missing | Page Content exposes list/detail/create/update/archive/restore under `/song-thanh/page-contents`; direct file refs sync file_usage internally. |
| news_category | ready | ready | ready | ready | ready | ready | missing | News Category exposes list/detail/create/update/archive/restore under `/song-thanh/news-categories`; `page_content.news_category_id` stores the nullable article relation. |
| banner | ready | ready | ready | ready | ready | ready | missing | Banner exposes list/detail/create/update/archive/restore under `/song-thanh/banners`; `image_file_id` syncs file_usage internally. |
| redirect_rule | ready | ready | ready | ready | ready | ready | missing | Redirect Manager exposes list/detail/create/update/archive/restore under `/song-thanh/redirects`; no public router or relation route is part of this slice. |
| audit_log | ready | ready | missing | missing | missing | missing | missing | Audit Log exposes read-only list/detail under `/song-thanh/audit-logs`; no admin mutation/export/replay/rollback route exists. |
| tag | missing | missing | foundation-only | foundation-only | foundation-only | foundation-only | missing | Internal foundation only. |
| product_image | missing | missing | foundation-only | foundation-only | foundation-only | foundation-only | missing | Internal media child foundation only; schema now allows optional `product_variant_id` for variant-specific galleries. |
| technical_document | ready | ready | ready | ready | ready | ready | foundation-only | Admin metadata contract exposed via `/song-thanh/technical-documents`; supports nullable `product_variant_id`, but still has no binary upload, download URL, or version-history route. |
| spec_group | missing | missing | foundation-only | foundation-only | foundation-only | foundation-only | missing | Internal spec foundation only. |
| product_spec | missing | missing | foundation-only | foundation-only | foundation-only | foundation-only | missing | Internal spec foundation only. |
| variant_spec_group | missing | missing | foundation-only | foundation-only | foundation-only | foundation-only | missing | Internal spec foundation only. |
| variant_spec | missing | missing | foundation-only | foundation-only | foundation-only | foundation-only | missing | Internal spec foundation only. |
| variant_attribute | ready | ready | ready | ready | ready | foundation-only | missing | Scoped admin child surface under `/song-thanh/product-variants/:id/attributes`; restore remains foundation-only. |
| product_highlight_spec | ready | missing | ready | ready | ready | ready | missing | Scoped child surface under `/song-thanh/product-groups/:id/highlight-specs`; stores curated public quick specs and optional source trace. |
| product_group_tag | missing | missing | missing | missing | missing | foundation-only | foundation-only | Pure relation foundation; attach/detach/restore internal only. |
| service_product_group | missing | missing | missing | missing | missing | foundation-only | foundation-only | Relation foundation is exposed only indirectly via `service` admin routes. |
| project_product_group | missing | missing | missing | missing | missing | foundation-only | foundation-only | Relation foundation is exposed only indirectly via `project` admin routes. |

## 3. Response shape

### 3.1 Current shapes (observed)

Current exposed surface uses only custom shapes.

No currently exposed route returns Strapi default entity envelopes such as `data` / `attributes`.

Observed shapes:

| domain | action family | current shape | shape type | notes |
| --- | --- | --- | --- | --- |
| service | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope; rows include customer-facing service fields and relation counts. |
| service | detail | `{ service, related_product_groups, related_product_group_counts }` | custom | Top-level domain detail envelope; service fields include `subtitle`, `when_to_contact`, `deliverables`, `typical_duration`, `sort_order`, `icon_key`. |
| service | create / update / archive / restore / relation mutations | same as detail | custom | Mutation responses reuse detail shape. |
| project | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope. |
| project | detail | `{ project, related_product_groups, related_product_group_counts }` | custom | Top-level domain detail envelope. |
| project | create / update / archive / restore / relation mutations | same as detail | custom | Mutation responses reuse detail shape. |
| product_category | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `product_category`, including `parent_name` and active product group dependency count. |
| product_category | detail | `{ category, dependency_counts }` | custom | Category row plus dependency counts. |
| product_category | create / update / archive / restore | same as detail | custom | Mutation responses reuse category detail shape. |
| brand | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `brand`, including `primary_category_id`, `primary_category_name`, and active product group dependency count. |
| brand | detail | `{ brand, dependency_counts }` | custom | Brand row plus dependency counts. |
| brand | create / update / archive / restore | same as detail | custom | Mutation responses reuse brand detail shape. |
| brand_page | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope starting from `brand`, with page status and readiness counters for content editors. |
| brand_page | detail | `{ brand_page, brand, stats, sources, featured_product_groups, dependency_counts }` | custom | Brand-owned page detail for `/doi-tac-thuong-hieu/{slug}` content. |
| brand_page | create / update / archive / restore | same as detail | custom | Mutations reuse brand page detail shape and keep logo/name/slug/product ownership in their original modules. |
| product_group | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over parent `product_group`, including level-1/level-2 category path, brand summary, and variant/document counts. |
| product_group | detail | `{ product_group, dependency_counts }` | custom | Parent product group row plus active dependency counts. |
| product_group | create / update / archive / restore | same as detail | custom | Mutation responses reuse product group detail shape. |
| product_variant | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `product_variant`, including product group summary and active quote item count. |
| product_variant | detail | `{ product_variant, dependency_counts }` | custom | Variant row plus active quote item dependency count. |
| product_variant | create / update / archive / restore | same as detail | custom | Mutation responses reuse product variant detail shape. |
| technical_document | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `technical_document`, including product group summary, optional product variant summary, file filename, and active file usage count. |
| technical_document | detail | `{ technical_document, dependency_counts }` | custom | Technical document metadata row plus optional product variant context and active file usage count. |
| technical_document | create / update / archive / restore | same as detail | custom | Mutation responses reuse technical document detail shape. |
| customer_profile | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `customer_profile`, including derived contact/quote counts and last interaction summary. |
| customer_profile | detail | `{ customer, summary, interactions, contacts, quotes }` | custom | Customer workbench detail combines the profile row with derived interaction history and related source records. |
| customer_profile | create / update / archive / restore | same as detail | custom | Mutations reuse customer detail shape and never rewrite the original `contact_request` / `quote_request` payloads. |
| contact_request | list | `{ items, assignee_options, pagination, filters }` | custom | Top-level custom list envelope over `contact_request`; no customer message mutation surface. |
| contact_request | detail | `{ contact, internal_notes, assignee_options }` | custom | Contact detail includes read-only customer content, trace fields, and active internal notes. |
| contact_request | status / assignee / note mutations | same as detail | custom | Processing mutations reuse contact detail shape; admin cannot edit original customer fields. |
| quote_request | list | `{ items, assignee_options, pagination, filters }` | custom | Top-level custom list envelope over `quote_request`; each row includes item_count and first_item display summary. |
| quote_request | detail | `{ quote, items, internal_notes, assignee_options }` | custom | Quote detail includes read-only customer content, read-only quote items, trace fields, and active internal notes. |
| quote_request | status / assignee / note mutations | same as detail | custom | Processing mutations reuse quote detail shape; admin cannot edit original customer fields or quote_item rows. |
| menu | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `menu`. |
| menu | detail | `{ menu, items, flat_items }` | custom | Detail returns the menu row, nested menu item tree, and flat item list for parent/reorder controls. |
| menu | create / update / archive / restore | same as detail | custom | Menu mutations reuse menu detail shape. |
| menu_item | create / update / reorder / archive / restore | `{ menu, items, flat_items }` | custom | Item mutations return the owning menu detail shape after the change. |
| page_content | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `page_content`; list rows omit `content_html`. |
| page_content | detail | `{ page_content }` | custom | Detail returns the full page_content row for the editor. |
| page_content | create / update / archive / restore | same as detail | custom | Mutation responses reuse page content detail shape and sync direct file_usage references internally. |
| news_category | list | `{ items, filters }` | custom | Top-level custom list envelope over `news_category`; list supports `deleted_scope` for active/deleted/all category management. |
| news_category | detail | `{ news_category }` | custom | Detail returns one news category row for the editor. |
| news_category | create / update / archive / restore | same as detail | custom | Mutations reuse news category detail shape and use soft-delete via `deleted_at`. |
| banner | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `banner`. |
| banner | detail | `{ banner }` | custom | Detail returns one banner row for the editor. |
| banner | create / update / archive / restore | same as detail | custom | Mutation responses reuse banner detail shape and sync image file_usage internally. |
| redirect_rule | list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `redirect_rule`. |
| redirect_rule | detail | `{ redirect }` | custom | Detail returns one redirect_rule row for the editor. |
| redirect_rule | create / update / archive / restore | same as detail | custom | Mutation responses reuse redirect detail shape. |
| audit_log | list | `{ items, pagination, filters }` | custom | Top-level custom read-only list envelope over `audit_log`. |
| audit_log | detail | `{ audit_log }` | custom | Detail returns one audit_log row with old_value, new_value, and changed_fields. |
| import | batch list | `{ items, pagination, filters }` | custom | Top-level custom list envelope. |
| import | batch detail | `{ batch, source_file, summaries }` | custom | Top-level batch detail envelope. |
| import | pending product groups | `{ batch_id, items, pagination, filters, summary }` | custom | Read-only batch staging view. |
| import | pending variants | `{ batch_id, items, pagination, filters, summary }` | custom | Read-only batch staging view. |
| import | conflicts | `{ batch_id, items, pagination, filters, summary }` | custom | Read-only batch conflict view. |
| import | conflict resolution | `{ batch_id, conflict }` | custom | Single-conflict resolution mutation result with latest resolution snapshot. |
| import | review transition | `{ batch_id, previous_status, batch, review_updates, identifier_prerequisites, readiness }` | custom | Thin review-before-apply mutation result. |
| import | readiness | `{ batch_id, batch_status, required_batch_status, validation }` | custom | Read-only readiness snapshot. |
| import | intake | `{ batch, source_file, raw_summary, staging_summary, conflict_summary, next_step }` | custom | Controlled intake/staging mutation result. |
| import | apply | `{ batch_id, applied, result }` | custom | Controlled synchronous apply mutation result. |
| file | file list | `{ items, pagination, filters }` | custom | Top-level custom list envelope over `file_metadata`. |
| file | file detail | `{ file, usage_counts }` | custom | Metadata detail plus active/deleted usage counts. |
| file | usage list | `{ file, usages, usage_counts, filters }` | custom | Usage detail for one file. |
| file | usage detail | `{ usage, file }` | custom | Single `file_usage` row plus owning metadata row. |
| file | metadata create / archive / restore | `{ file, usage_counts }` | custom | Mutation responses reuse file detail shape. |
| public_site_shell | read | `{ company_info, social_links, header_menu, footer_menu }` | custom | Public shell envelope for header/footer/company identity. |
| public_product_category | list | `{ items }` | custom | Public category tree without admin-only workflow fields. |
| public_product_group | list | `{ items, pagination, filters, facets }` | custom | Public product group listing for listing/search pages. |
| public_product_group | detail | `{ product_group, brand, images, variants, highlight_specs, shared_spec_groups, technical_documents }` | custom | Public PDP detail envelope; `highlight_specs` is the curated group-level quick-spec list, variants may carry their own `highlight_specs`, `images` may include variant-linked rows via `product_variant_id`, and each variant may carry `detailed_description` as the selected-code content override. |
| public_product_group | view | `{ recorded, view_count }` | custom | Public view counter acknowledgement for PDP tracking without tying counts to server-side prefetch. |
| public_service | list | `{ items, pagination, filters }` | custom | Public published service listing. |
| public_service | detail | `{ service, related_product_groups }` | custom | Public published service detail by slug. |
| public_project | list | `{ items, pagination, filters }` | custom | Public published project listing. |
| public_project | detail | `{ project, gallery, related_product_groups }` | custom | Public published project detail by slug. |
| public_brand | list | `{ items, pagination, filters }` | custom | Public active brand listing for partner sections; rows include `has_detail_page`. |
| public_brand | detail | `{ brand, brand_page, hero_banner, verified_stats, derived_categories, pinned_products, sources }` | custom | Public published brand detail by slug with verified stats only and pinned public products only. |
| public_page_content | detail | `{ page_content }` | custom | Public published page content by slug. |
| public_news_category | list | `{ items }` | custom | Public active news category list for `/tin-tuc` filters. |
| public_banner | list | `{ items, filters }` | custom | Public active banner listing, optionally filtered by position. |
| public_file | stream | binary response | custom | Public files are streamed by ID; JSON file summaries expose `url`, never raw storage paths. |
| public_contact_request | create | `{ contact_request }` | custom | Public contact intake acknowledgement. |
| public_quote_request | create | `{ quote_request, items }` | custom | Public quote-request intake acknowledgement. |

Consistency observations:

- Within each domain, list shape and detail/mutation shape are intentionally different.
- Across `service`, `project`, `product_group`, `product_variant`, `technical_document`, and `import`, the structures are parallel in style but not identical because top-level entity keys and summary blocks differ by domain.
- Across the currently exposed route surface, there is no mixture of Strapi default responses and custom responses; the exposed surface is fully custom.

### 3.2 Target shape (proposed for next slice)

This is a proposal only. It is not implemented.
It has not been adopted as a locked contract.

Proposed next-step target:

- Keep custom admin contracts instead of switching to Strapi default envelopes.
- Standardize an outer response envelope across domains:
  - list: `{ data: { items, pagination, filters } }`
  - detail: `{ data: { entity, relations, summaries } }`
  - mutation: same envelope as detail
- Keep domain-specific payload names inside `data`, but standardize the outer shell and pagination conventions.
- Standardize error payload shape separately in a later slice, rather than per-controller ad hoc output.

## 4. RBAC

### 4.1 Current code-enforced permissions / guards

Current route surface:

- All exposed routes are mounted in Strapi admin API via `strapi.server.api('admin').routes(...)`.
- Every exposed route uses `admin::hasPermissions`.
- Every exposed controller also checks `ctx.state.user.id` and throws `401` if no authenticated Strapi admin user is present.
- No public route was found in the current code surface.
- No extra custom middleware chain was observed on these routes beyond the policy entries.

Current permission actions observed:

| domain | action UID | enforced in code |
| --- | --- | --- |
| service | `admin::song-thanh.service.read` | yes |
| service | `admin::song-thanh.service.create` | yes |
| service | `admin::song-thanh.service.update` | yes |
| service | `admin::song-thanh.service-product-group.update` | yes |
| import | `admin::song-thanh.import.intake` | yes |
| import | `admin::song-thanh.import.read` | yes |
| import | `admin::song-thanh.import.resolve` | yes |
| import | `admin::song-thanh.import.review-transition` | yes |
| import | `admin::song-thanh.import.apply` | yes |
| import | `admin::song-thanh.import.taxonomy-bootstrap` | yes |
| project | `admin::song-thanh.project.read` | yes |
| project | `admin::song-thanh.project.create` | yes |
| project | `admin::song-thanh.project.update` | yes |
| project | `admin::song-thanh.project-product-group.update` | yes |
| file | `admin::song-thanh.file.read` | yes |
| file | `admin::song-thanh.file.create` | yes |
| file | `admin::song-thanh.file.archive` | yes |
| file | `admin::song-thanh.file.restore` | yes |
| product_category | `admin::song-thanh.product-category.read` | yes |
| product_category | `admin::song-thanh.product-category.create` | yes |
| product_category | `admin::song-thanh.product-category.update` | yes |
| product_category | `admin::song-thanh.product-category.archive` | yes |
| product_category | `admin::song-thanh.product-category.restore` | yes |
| brand | `admin::song-thanh.brand.read` | yes |
| brand | `admin::song-thanh.brand.create` | yes |
| brand | `admin::song-thanh.brand.update` | yes |
| brand | `admin::song-thanh.brand.archive` | yes |
| brand | `admin::song-thanh.brand.restore` | yes |
| product_group | `admin::song-thanh.product-group.read` | yes |
| product_group | `admin::song-thanh.product-group.create` | yes |
| product_group | `admin::song-thanh.product-group.update` | yes |
| product_group | `admin::song-thanh.product-group.archive` | yes |
| product_group | `admin::song-thanh.product-group.restore` | yes |
| product_variant | `admin::song-thanh.product-variant.read` | yes |
| product_variant | `admin::song-thanh.product-variant.create` | yes |
| product_variant | `admin::song-thanh.product-variant.update` | yes |
| product_variant | `admin::song-thanh.product-variant.archive` | yes |
| product_variant | `admin::song-thanh.product-variant.restore` | yes |
| technical_document | `admin::song-thanh.technical-document.read` | yes |
| technical_document | `admin::song-thanh.technical-document.create` | yes |
| technical_document | `admin::song-thanh.technical-document.update` | yes |
| technical_document | `admin::song-thanh.technical-document.archive` | yes |
| technical_document | `admin::song-thanh.technical-document.restore` | yes |
| contact | `admin::song-thanh.contact.read` | yes |
| contact | `admin::song-thanh.contact.update-status` | yes |
| contact | `admin::song-thanh.contact.assign` | yes |
| contact | `admin::song-thanh.contact-note.create` | yes |
| customer | `customer.read` | yes |
| customer | `customer.create` | yes |
| customer | `customer.update` | yes |
| customer | `customer.archive` | yes |
| customer | `customer.restore` | yes |
| menu | `admin::song-thanh.menu.read` | yes |
| menu | `admin::song-thanh.menu.create` | yes |
| menu | `admin::song-thanh.menu.update` | yes |
| menu | `admin::song-thanh.menu.archive` | yes |
| menu | `admin::song-thanh.menu.restore` | yes |
| menu_item | `admin::song-thanh.menu-item.create` | yes |
| menu_item | `admin::song-thanh.menu-item.update` | yes |
| menu_item | `admin::song-thanh.menu-item.reorder` | yes |
| menu_item | `admin::song-thanh.menu-item.archive` | yes |
| menu_item | `admin::song-thanh.menu-item.restore` | yes |
| page_content | `admin::song-thanh.page-content.read` | yes |
| page_content | `admin::song-thanh.page-content.create` | yes |
| page_content | `admin::song-thanh.page-content.update` | yes |
| page_content | `admin::song-thanh.page-content.archive` | yes |
| page_content | `admin::song-thanh.page-content.restore` | yes |
| news_category | `admin::song-thanh.news-category.read` | yes |
| news_category | `admin::song-thanh.news-category.create` | yes |
| news_category | `admin::song-thanh.news-category.update` | yes |
| news_category | `admin::song-thanh.news-category.archive` | yes |
| news_category | `admin::song-thanh.news-category.restore` | yes |
| banner | `admin::song-thanh.banner.read` | yes |
| banner | `admin::song-thanh.banner.create` | yes |
| banner | `admin::song-thanh.banner.update` | yes |
| banner | `admin::song-thanh.banner.archive` | yes |
| banner | `admin::song-thanh.banner.restore` | yes |
| redirect_rule | `admin::song-thanh.redirect.read` | yes |
| redirect_rule | `admin::song-thanh.redirect.create` | yes |
| redirect_rule | `admin::song-thanh.redirect.update` | yes |
| redirect_rule | `admin::song-thanh.redirect.archive` | yes |
| redirect_rule | `admin::song-thanh.redirect.restore` | yes |
| audit_log | `admin::song-thanh.audit-log.read` | yes |

Route-level enforcement summary:

| route family | auth | RBAC | notes |
| --- | --- | --- | --- |
| service admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check |
| import admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for intake, read, resolve, review-transition, and apply |
| project admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check |
| file admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, create metadata, archive, and restore |
| product category admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, create, update, archive, and restore |
| brand admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, create, update, archive, and restore |
| product group admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, create, update, archive, and restore |
| product variant admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, create, update, archive, and restore |
| technical document admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, create, update, archive, and restore |
| contact admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, status update, assignee update, and internal note creation |
| customer admin routes | authenticated | enforced | standalone API `AuthGuard` + `PermissionGuard` enforce `customer.read`, `customer.create`, `customer.update`, `customer.archive`, and `customer.restore` by route |
| menu admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for menu read/create/update/archive/restore and menu-item create/update/reorder/archive/restore |
| page content admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, create, update, archive, and restore |
| banner admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, create, update, archive, and restore |
| redirect admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read, create, update, archive, and restore |
| audit log admin routes | authenticated | enforced | `admin::hasPermissions` + controller-level authenticated admin check for read-only list and detail |

### 4.2 Proposed business-role mapping (not yet implemented)

This is a proposal only. No business-role mapping below is implemented in current Strapi code.

Minimal next-step proposal:

| proposed role bundle | intended action coverage | implementation state |
| --- | --- | --- |
| admin-viewer | `*.read` only | not yet implemented |
| admin-editor | `*.read`, `*.create`, `*.update` | not yet implemented |
| admin-relation-editor | `*.read`, `*.product-group.update` | not yet implemented |
| super-admin | all current and future custom actions | not yet implemented |

Important boundary:

- Current code enforces action UIDs only.
- Mapping those actions to business roles such as `content_manager`, `sales`, `viewer`, or similar does not exist yet in the repo code observed here.

## 5. Follow-up list

1. Decide whether the thin conflict-resolution route is sufficient after real operator usage, or whether import needs a richer dedicated resolution slice later.
2. Decide whether the thin review-transition route is sufficient, or whether pending-row manual edit needs a dedicated slice later. Current code now exposes review updates for status and identifier prerequisites only.
3. Standardize the custom response envelope before exposing more domains. Current `service`, `project`, `import`, `file`, `product_category`, `brand`, parent `product_group`, `product_variant`, `technical_document`, `contact_request`, `menu`, `page_content`, `banner`, `redirect_rule`, and `audit_log` are parallel in style but not formally normalized.
4. Add child route surfaces for product gallery and spec groups only when those slices are explicitly in scope; parent `product_group`, `product_variant`, `variant_attribute`, and standalone `technical_document` are now code-backed.
5. Decide whether richer spec groups should be edited inside a future variant detail slice or remain owned by the full Product Group editor. Current variant attributes are edited inside the product workspace.
6. Public redirect execution remains intentionally unwired. The admin `redirect_rule` CRUD contract exists, but frontend middleware, Nginx/Cloudflare sync, analytics, crawler testing, regex/wildcard rules, and bulk import are outside the current route surface.
7. `project_gallery` admin surface is now exposed under `/song-thanh/projects/:id/gallery` (list / attach / update / archive / restore / reorder) with five dedicated permission codes (`project_gallery.read|create|update|archive|restore`). FE `/du-an/[slug]` already consumes `gallery` items from the public project detail response.
8. Decide whether remaining supporting domains such as `tag`, `product_image`, and spec-related slices will remain internal-only or need admin route surfaces later.
9. Audit Log admin is now read-only. Log creation instrumentation for business mutations remains a separate cross-cutting concern and is not exposed as an admin route.
10. Keep custom admin permission bootstrap covered for every registered `admin::song-thanh.*` action, including `import.taxonomy-bootstrap`, so Super Admin reset stays in sync after restart.
11. Refine RBAC taxonomy only after more domains are exposed. Current action UIDs are enforced, but business-role bundles are still only conceptual.

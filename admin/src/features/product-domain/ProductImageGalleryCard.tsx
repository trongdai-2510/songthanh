'use client';

import { useCallback, useEffect, useState } from 'react';

import { ActionResultDialog, type ActionResultDialogState } from '@/components/feedback/ActionResultDialog';
import { Field } from '@/components/form/Field';
import { FileReferencePicker } from '@/components/form/ReferencePickers';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  AdminFileThumbnail,
  type AdminPreviewFile
} from '@/features/website-content/AdminFileThumbnail';
import { apiClient } from '@/lib/api-client';
import { byId, endpoints } from '@/lib/api-endpoints';
import {
  ArrowDown,
  ArrowUp,
  ImageIcon,
  Plus,
  Save,
  Trash2
} from '@/components/icons';

interface GalleryImageRecord {
  id: string;
  product_group_id: string;
  product_variant_id: string | null;
  file_id: string;
  alt_text: string | null;
  sort_order: number;
  file: AdminPreviewFile | null;
}

interface ProductImageGalleryCardProps {
  productGroupId: string;
  canEdit: boolean;
}

interface DraftItem {
  // local-only id for keying; not sent to server
  uid: string;
  file_id: string;
  alt_text: string;
  file: AdminPreviewFile | null;
}

function newUid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `tmp-${Math.random().toString(36).slice(2, 11)}`;
}

export function ProductImageGalleryCard({ productGroupId, canEdit }: ProductImageGalleryCardProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState<DraftItem[]>([]);
  const [initial, setInitial] = useState<DraftItem[]>([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerFileId, setPickerFileId] = useState<string>('');
  const [dialog, setDialog] = useState<ActionResultDialogState | null>(null);

  const galleryUrl = `${byId(endpoints.songThanh.productGroups, productGroupId)}/images`;

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiClient.get<{ items: GalleryImageRecord[] }>(galleryUrl);
      const items: DraftItem[] = response.items.map((item) => ({
        uid: item.id,
        file_id: item.file_id,
        alt_text: item.alt_text ?? '',
        file: item.file
      }));
      setDraft(items);
      setInitial(items);
    } catch (error) {
      setDialog({
        tone: 'error',
        title: 'Không tải được thư viện ảnh',
        description: error instanceof Error ? error.message : String(error)
      });
    } finally {
      setLoading(false);
    }
  }, [galleryUrl]);

  useEffect(() => {
    if (productGroupId) void load();
  }, [productGroupId, load]);

  function move(index: number, delta: -1 | 1) {
    const target = index + delta;
    if (target < 0 || target >= draft.length) return;
    const next = [...draft];
    [next[index], next[target]] = [next[target], next[index]];
    setDraft(next);
  }

  function remove(index: number) {
    setDraft((prev) => prev.filter((_, i) => i !== index));
  }

  function updateAlt(index: number, value: string) {
    setDraft((prev) => prev.map((item, i) => (i === index ? { ...item, alt_text: value } : item)));
  }

  function addFromPicker(fileId: string) {
    const trimmed = fileId.trim();
    if (!trimmed) return;
    if (draft.some((item) => item.file_id === trimmed)) {
      setDialog({ tone: 'warning', title: 'Ảnh đã có trong thư viện', description: 'Bỏ qua trùng lặp.' });
      setPickerFileId('');
      return;
    }
    setDraft((prev) => [
      ...prev,
      { uid: newUid(), file_id: trimmed, alt_text: '', file: null }
    ]);
    setPickerFileId('');
    setPickerOpen(false);
  }

  async function save() {
    setSaving(true);
    try {
      const response = await apiClient.put<{ items: GalleryImageRecord[] }>(galleryUrl, {
        images: draft.map((item) => ({
          file_id: item.file_id,
          alt_text: item.alt_text.trim() || null
        }))
      });
      const items: DraftItem[] = response.items.map((item) => ({
        uid: item.id,
        file_id: item.file_id,
        alt_text: item.alt_text ?? '',
        file: item.file
      }));
      setDraft(items);
      setInitial(items);
      setDialog({ tone: 'success', title: 'Đã lưu thư viện ảnh', description: `${items.length} ảnh được lưu.` });
    } catch (error) {
      setDialog({
        tone: 'error',
        title: 'Lưu thất bại',
        description: error instanceof Error ? error.message : String(error)
      });
    } finally {
      setSaving(false);
    }
  }

  const isDirty =
    draft.length !== initial.length ||
    draft.some((item, index) => {
      const baseline = initial[index];
      return (
        !baseline ||
        baseline.file_id !== item.file_id ||
        (baseline.alt_text ?? '') !== (item.alt_text ?? '')
      );
    });

  return (
    <section className="rounded-sm border border-border bg-panel p-4">
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-semibold text-text">Thư viện ảnh sản phẩm</h2>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
              {draft.length} ảnh
            </span>
          </div>
          <p className="mt-1 text-[12px] leading-5 text-muted-foreground">
            Quản lý nhiều ảnh cho sản phẩm. Thứ tự ở đây sẽ áp dụng trên trang chi tiết. Ảnh đầu thường dùng làm ảnh
            chính của carousel.
          </p>
        </div>
        {canEdit && isDirty ? (
          <Button type="button" onClick={save} disabled={saving}>
            <Save className="h-3.5 w-3.5" />
            {saving ? 'Đang lưu...' : 'Lưu thư viện'}
          </Button>
        ) : null}
      </header>

      {loading ? (
        <div className="space-y-2">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : draft.length === 0 ? (
        <div className="rounded-sm border border-dashed border-border bg-muted/30 px-4 py-8 text-center">
          <p className="text-[13px] text-muted-foreground">Chưa có ảnh nào.</p>
          <p className="mt-1 text-[12px] text-muted-foreground">
            Bấm nút bên dưới để thêm ảnh từ thư viện file.
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {draft.map((item, index) => (
            <li
              key={item.uid}
              className="flex items-start gap-3 rounded-sm border border-border bg-white p-2"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-xs bg-primary/10 text-[11px] font-bold text-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xs border border-border bg-muted/40">
                <AdminFileThumbnail
                  file={
                    item.file ?? {
                      id: item.file_id,
                      original_filename: '',
                      mime_type: 'image/*'
                    }
                  }
                  alt={item.alt_text || `Ảnh ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-semibold text-text">
                  {item.file?.original_filename || `Ảnh ${index + 1}`}
                </p>
                <Input
                  value={item.alt_text}
                  disabled={!canEdit}
                  onChange={(e) => updateAlt(index, e.target.value)}
                  placeholder="Mô tả alt (tùy chọn — hỗ trợ SEO/accessibility)"
                  className="mt-1.5 h-8 text-[12px]"
                />
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <button
                  type="button"
                  disabled={!canEdit || index === 0}
                  onClick={() => move(index, -1)}
                  title="Lên"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-xs border border-border bg-white text-muted-foreground hover:border-primary/40 hover:text-text disabled:opacity-40"
                >
                  <ArrowUp className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  disabled={!canEdit || index === draft.length - 1}
                  onClick={() => move(index, 1)}
                  title="Xuống"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-xs border border-border bg-white text-muted-foreground hover:border-primary/40 hover:text-text disabled:opacity-40"
                >
                  <ArrowDown className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  disabled={!canEdit}
                  onClick={() => remove(index)}
                  title="Xóa khỏi thư viện"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-xs border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-40"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {canEdit ? (
        <div className="mt-4 border-t border-border pt-4">
          {pickerOpen ? (
            <div className="space-y-2 rounded-sm border border-primary/30 bg-primary/5 p-3">
              <p className="text-[12px] font-semibold text-primaryStrong">Chọn ảnh từ thư viện file</p>
              <Field label="">
                <FileReferencePicker
                  value={pickerFileId}
                  fieldLabel="ảnh sản phẩm"
                  allowedMimePrefix="image/"
                  preferredGroup="product_image"
                  onChange={(value) => setPickerFileId(value)}
                />
              </Field>
              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={() => addFromPicker(pickerFileId)}
                  disabled={!pickerFileId}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Thêm
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setPickerOpen(false);
                    setPickerFileId('');
                  }}
                >
                  Hủy
                </Button>
              </div>
            </div>
          ) : (
            <Button type="button" variant="secondary" onClick={() => setPickerOpen(true)}>
              <Plus className="h-3.5 w-3.5" />
              Thêm ảnh vào thư viện
            </Button>
          )}
        </div>
      ) : null}

      {dialog ? <ActionResultDialog state={dialog} onClose={() => setDialog(null)} /> : null}
    </section>
  );
}

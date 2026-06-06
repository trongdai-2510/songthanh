'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Search } from '@/components/icons';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Skeleton } from '@/components/ui/Skeleton';
import { Pagination } from '@/components/data-table/Pagination';
import { apiClient } from '@/lib/api-client';
import { formatDate, formatValue } from '@/lib/formatters';
import { extractItems, extractPagination } from '@/features/shared/extract';

type WorkbenchType = 'contact' | 'quote';

const copy = {
  contact: {
    title: 'Liên hệ',
    subtitle: 'Tin nhắn từ khách hàng qua form liên hệ. Cập nhật trạng thái và ghi chú xử lý.',
    search: 'Tìm theo tên khách, công ty, email, số điện thoại...',
    primaryLabel: 'Khách liên hệ'
  },
  quote: {
    title: 'Yêu cầu báo giá',
    subtitle: 'Yêu cầu báo giá từ khách hàng — xem sản phẩm yêu cầu, cập nhật trạng thái và ghi chú.',
    search: 'Tìm theo tên khách, công ty, email, số điện thoại...',
    primaryLabel: 'Khách yêu cầu'
  }
} satisfies Record<WorkbenchType, Record<string, string>>;

type StatusTab = { key: string; label: string; statuses: string[] };

const STATUS_TABS: StatusTab[] = [
  { key: 'all', label: 'Tất cả', statuses: [] },
  { key: 'new', label: 'Mới', statuses: ['new', 'open', 'created'] },
  { key: 'in_progress', label: 'Đang xử lý', statuses: ['in_progress', 'in_review', 'pending'] },
  { key: 'done', label: 'Đã xong', statuses: ['done', 'resolved', 'closed', 'completed'] },
  { key: 'spam', label: 'Spam / Không hợp lệ', statuses: ['spam', 'invalid', 'rejected'] }
];

export function ContactQuoteListPage({
  type,
  endpoint,
  detailPath
}: {
  type: WorkbenchType;
  endpoint: string;
  detailPath: string;
}) {
  const [data, setData] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [createdFrom, setCreatedFrom] = useState('');
  const [createdTo, setCreatedTo] = useState('');
  const [assigneeFilter, setAssigneeFilter] = useState('');
  const [page, setPage] = useState(1);
  const text = copy[type];

  const currentTabStatuses = STATUS_TABS.find((t) => t.key === activeTab)?.statuses ?? [];

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams();
        params.set('page', String(page));
        params.set('page_size', '20');
        if (query.trim()) params.set('q', query.trim());
        if (currentTabStatuses.length > 0) params.set('status', currentTabStatuses.join(','));
        if (createdFrom) params.set('created_from', createdFrom);
        if (createdTo) params.set('created_to', createdTo);
        if (assigneeFilter) params.set('assigned_to', assigneeFilter);
        const result = await apiClient.get<unknown>(`${endpoint}?${params.toString()}`);
        if (active) setData(result);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'Không tải được dữ liệu.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [assigneeFilter, createdFrom, createdTo, currentTabStatuses, endpoint, page, query]);

  const items = useMemo(() => extractItems(data), [data]);
  const pagination = extractPagination(data, items.length);
  const assigneeOptions = useMemo(() => {
    if (!data || typeof data !== 'object') return [];
    const opts = (data as Record<string, unknown>)['assignee_options'];
    return Array.isArray(opts) ? (opts as Array<{ id: number; label: string }>) : [];
  }, [data]);

  const hasSecondaryFilters = Boolean(query.trim() || createdFrom || createdTo || assigneeFilter);

  function clearFilters() {
    setQuery('');
    setCreatedFrom('');
    setCreatedTo('');
    setAssigneeFilter('');
    setPage(1);
  }

  /* ── New/unread badge count from status_counts ── */
  const newCount = useMemo(() => {
    if (!data || typeof data !== 'object') return 0;
    const sc = (data as Record<string, unknown>)['status_counts'];
    if (!sc || typeof sc !== 'object') return 0;
    const obj = sc as Record<string, number>;
    return (obj['new'] ?? 0) + (obj['open'] ?? 0) + (obj['created'] ?? 0);
  }, [data]);

  return (
    <section className="admin-page">
      {/* Page header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-[20px] font-semibold leading-7 tracking-tight text-text">
            {text.title}
          </h1>
          {newCount > 0 && (
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-semibold text-white">
              {newCount > 99 ? '99+' : newCount}
            </span>
          )}
        </div>
        <p className="mt-1 max-w-3xl text-sm text-[#444653]">{text.subtitle}</p>
      </div>

      <Card className="flex min-h-[420px] flex-col overflow-hidden border-[#c4c5d5]">
        {/* Status tabs — pill style */}
        <div className="flex items-center gap-0 overflow-x-auto border-b border-border bg-panel px-4">
          {STATUS_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            const tabNewCount =
              tab.key === 'new' && newCount > 0 ? newCount : null;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => { setActiveTab(tab.key); setPage(1); }}
                className={
                  'shrink-0 border-b-2 px-3 py-2.5 text-[13px] font-medium transition-colors ' +
                  (isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-slate-500 hover:text-slate-800')
                }
              >
                {tab.label}
                {tabNewCount !== null && (
                  <span className="ml-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                    {tabNewCount > 99 ? '99+' : tabNewCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Secondary filters */}
        <div className="border-b border-border bg-panel px-4 py-3">
          <div className="flex flex-col gap-2.5 xl:flex-row xl:items-end xl:justify-between">
            <div className="flex min-w-0 flex-1 flex-wrap items-end gap-2.5">
              <div className="relative min-w-[280px] flex-[1_1_320px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-9"
                  value={query}
                  onChange={(event) => { setQuery(event.target.value); setPage(1); }}
                  placeholder={text.search}
                />
              </div>
              {assigneeOptions.length > 0 && (
                <label className="block min-w-[160px]">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                    Người phụ trách
                  </span>
                  <Select
                    value={assigneeFilter}
                    onChange={(event) => { setAssigneeFilter(event.target.value); setPage(1); }}
                  >
                    <option value="">Tất cả</option>
                    {assigneeOptions.map((option) => (
                      <option key={option.id} value={String(option.id)}>
                        {option.label}
                      </option>
                    ))}
                  </Select>
                </label>
              )}
              <FilterDateInput
                label="Từ ngày"
                value={createdFrom}
                onChange={(v) => { setCreatedFrom(v); setPage(1); }}
              />
              <FilterDateInput
                label="Đến ngày"
                value={createdTo}
                onChange={(v) => { setCreatedTo(v); setPage(1); }}
              />
            </div>
            <Button
              type="button"
              className="h-[var(--control-height)]"
              variant="secondary"
              disabled={!hasSecondaryFilters}
              onClick={clearFilters}
            >
              Xóa lọc
            </Button>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <InboxSkeleton />
        ) : error ? (
          <div className="p-4">
            <ErrorState message={error} />
          </div>
        ) : items.length === 0 ? (
          <div className="p-4">
            <EmptyState
              description={
                activeTab !== 'all'
                  ? `Không có ${STATUS_TABS.find((t) => t.key === activeTab)?.label.toLowerCase()} nào.`
                  : 'Chưa có dữ liệu.'
              }
            />
          </div>
        ) : (
          <div className="flex flex-1 flex-col">
            <div className="flex-1 space-y-1.5 p-3">
              {items.map((item, index) => {
                const id = String(item.id ?? index);
                const name = type === 'contact'
                  ? formatValue(item.full_name)
                  : formatValue(item.full_name ?? item.customer_name);
                const status = String(item.status || '').toLowerCase();
                const isNew = ['new', 'open', 'created'].includes(status);
                const isDone = ['done', 'resolved', 'closed', 'completed', 'spam', 'invalid', 'rejected'].includes(status);
                const createdAt = new Date(String(item.created_at || ''));
                const isOverdue =
                  !isNew && !isDone && !isNaN(createdAt.getTime()) &&
                  Date.now() - createdAt.getTime() > 48 * 60 * 60 * 1000;
                const preview = formatValue(item.subject || item.message);
                const assignee = assigneeOptions.find(
                  (o) => String(o.id) === String(item.assigned_to)
                )?.label ?? null;

                return (
                  <InboxRow
                    key={id}
                    id={id}
                    name={name}
                    status={status}
                    phone={String(item.phone || '')}
                    email={String(item.email || '')}
                    preview={preview}
                    createdAt={String(item.created_at || '')}
                    assignee={assignee}
                    isNew={isNew}
                    isOverdue={isOverdue}
                    detailPath={detailPath}
                  />
                );
              })}
            </div>
            <Pagination
              page={pagination.page}
              pageSize={pagination.page_size}
              total={pagination.total}
              onPageChange={setPage}
            />
          </div>
        )}
      </Card>
    </section>
  );
}

/* ── Inbox Row ── */

function InboxRow({
  id,
  name,
  status,
  phone,
  email,
  preview,
  createdAt,
  assignee,
  isNew,
  isOverdue,
  detailPath,
}: {
  id: string;
  name: string;
  status: string;
  phone: string;
  email: string;
  preview: string;
  createdAt: string;
  assignee: string | null;
  isNew: boolean;
  isOverdue: boolean;
  detailPath: string;
}) {
  const initials = getInitials(name === '—' ? '' : name);
  const avatarBg = isNew
    ? '#3b82f6'
    : isOverdue
    ? '#f59e0b'
    : ['in_progress', 'in_review', 'pending'].includes(status)
    ? '#10b981'
    : '#94a3b8';

  const rowBg = isNew
    ? 'bg-[#eff6ff] border-[#bfdbfe]'
    : isOverdue
    ? 'bg-[#fffbeb] border-[#fcd34d]'
    : 'bg-panel border-border';

  const contact = [phone, email].filter(Boolean).join(' · ');

  return (
    <Link
      href={`${detailPath}/${id}`}
      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors hover:border-slate-400 ${rowBg}`}
    >
      {/* Avatar */}
      <div
        className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
        style={{ backgroundColor: avatarBg }}
      >
        {initials}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[13px] font-medium text-text">{name}</span>
          <Badge tone={statusTone(status)}>{statusLabel(status)}</Badge>
        </div>
        {contact && (
          <div className="mt-0.5 text-[11px] text-muted-foreground">{contact}</div>
        )}
        {preview !== '—' && (
          <div className="mt-0.5 max-w-[380px] truncate text-[11px] text-muted-foreground">
            {preview}
          </div>
        )}
      </div>

      {/* Meta */}
      <div className="shrink-0 text-right">
        <div className="text-[11px] text-muted-foreground">{formatDate(createdAt)}</div>
        <div className="mt-0.5 text-[11px] text-muted-foreground">
          {assignee ?? 'Chưa có người xử lý'}
        </div>
      </div>
    </Link>
  );
}

/* ── Inbox Skeleton ── */

function InboxSkeleton() {
  return (
    <div className="space-y-1.5 p-4">
      {Array.from({ length: 7 }).map((_, index) => (
        <div
          key={index}
          className="flex h-[72px] items-center gap-3 rounded-lg border border-border bg-panel px-3"
        >
          <Skeleton className="h-[30px] w-[30px] shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-2/5" />
            <Skeleton className="h-3 w-3/5" />
          </div>
          <Skeleton className="h-3 w-20 shrink-0" />
        </div>
      ))}
    </div>
  );
}

/* ── Helpers ── */

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KH';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts.at(-1)!.charAt(0)).toUpperCase();
}

function FilterDateInput({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative min-w-[160px]">
      {!value && (
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          {label}
        </span>
      )}
      <Input
        type="date"
        value={value}
        aria-label={label}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

function statusTone(
  value: unknown
): 'default' | 'active' | 'inactive' | 'archived' | 'success' | 'warning' | 'danger' | 'info' {
  const s = String(value || '').toLowerCase();
  if (['new', 'open', 'created', 'pending', 'in_review', 'in_progress'].includes(s)) return 'warning';
  if (['resolved', 'closed', 'done', 'completed'].includes(s)) return 'success';
  if (['archived', 'deleted'].includes(s)) return 'archived';
  if (['inactive', 'locked'].includes(s)) return 'inactive';
  if (['spam', 'invalid', 'rejected'].includes(s)) return 'danger';
  return 'info';
}

function statusLabel(value: unknown): string {
  const s = String(value || '').toLowerCase();
  const map: Record<string, string> = {
    new: 'Mới',
    open: 'Mới',
    created: 'Mới',
    in_progress: 'Đang xử lý',
    in_review: 'Đang xem xét',
    pending: 'Chờ xử lý',
    done: 'Đã xong',
    resolved: 'Đã xong',
    closed: 'Đã đóng',
    completed: 'Hoàn thành',
    spam: 'Spam',
    invalid: 'Không hợp lệ',
    rejected: 'Từ chối',
    archived: 'Đã lưu trữ',
    deleted: 'Đã xóa'
  };
  return map[s] ?? formatValue(value);
}

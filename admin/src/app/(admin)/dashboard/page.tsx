'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  FileText,
  Image as ImageIcon,
  Mail,
  Menu as MenuIcon,
} from '@/components/icons';

import { useAuthState } from '@/features/auth/useAuthState';
import { apiClient } from '@/lib/api-client';
import { endpoints } from '@/lib/api-endpoints';
import { extractItems, extractPagination } from '@/features/shared/extract';

interface DashboardCounts {
  contactNew: number;
  quoteNew: number;
  bannerTotal: number | null;
  menuTotal: number | null;
  serviceTotal: number | null;
  projectTotal: number | null;
}

function extractNewCount(data: unknown): number {
  if (!data || typeof data !== 'object') return 0;
  const sc = (data as Record<string, unknown>).status_counts;
  if (sc && typeof sc === 'object') {
    const obj = sc as Record<string, number>;
    return (obj.new ?? 0) + (obj.open ?? 0) + (obj.created ?? 0);
  }
  return 0;
}

function extractTotal(data: unknown): number | null {
  const items = extractItems(data);
  const pag = extractPagination(data, items.length);
  return pag.total > 0 ? pag.total : null;
}

export default function DashboardPage() {
  const auth = useAuthState();
  const user = auth.user;

  const [counts, setCounts] = useState<DashboardCounts>({
    contactNew: 0,
    quoteNew: 0,
    bannerTotal: null,
    menuTotal: null,
    serviceTotal: null,
    projectTotal: null,
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!auth.hydrated) return;

    async function loadCounts() {
      const results = await Promise.allSettled([
        apiClient.get<unknown>(`${endpoints.songThanh.contacts}?page_size=1`),
        apiClient.get<unknown>(`${endpoints.songThanh.quotes}?page_size=1`),
        apiClient.get<unknown>(`${endpoints.songThanh.banners}?page_size=1`),
        apiClient.get<unknown>(`${endpoints.songThanh.menus}?page_size=1`),
        apiClient.get<unknown>(`${endpoints.songThanh.services}?page_size=1`),
        apiClient.get<unknown>(`${endpoints.songThanh.projects}?page_size=1`),
      ]);

      setCounts({
        contactNew:
          results[0].status === 'fulfilled' ? extractNewCount(results[0].value) : 0,
        quoteNew:
          results[1].status === 'fulfilled' ? extractNewCount(results[1].value) : 0,
        bannerTotal:
          results[2].status === 'fulfilled' ? extractTotal(results[2].value) : null,
        menuTotal:
          results[3].status === 'fulfilled' ? extractTotal(results[3].value) : null,
        serviceTotal:
          results[4].status === 'fulfilled' ? extractTotal(results[4].value) : null,
        projectTotal:
          results[5].status === 'fulfilled' ? extractTotal(results[5].value) : null,
      });
      setReady(true);
    }

    void loadCounts();
  }, [auth.hydrated]);

  const today = new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const displayName = user?.display_name || user?.email || 'bạn';
  const firstName = displayName.trim().split(/\s+/).at(-1) ?? displayName;

  return (
    <section className="space-y-7">
      {/* Greeting */}
      <div>
        <h1 className="text-[20px] font-medium text-text">Xin chào, {firstName}</h1>
        <p className="mt-0.5 text-[13px] capitalize text-muted-foreground">{today}</p>
      </div>

      {/* Alert: unprocessed contacts */}
      {ready && counts.contactNew > 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-red-500" />
          <span className="text-sm text-[#1d4ed8]">
            {counts.contactNew} liên hệ mới chưa có ai xử lý —{' '}
            <Link
              href="/contacts"
              className="font-semibold underline underline-offset-2 hover:no-underline"
            >
              Xem ngay →
            </Link>
          </span>
        </div>
      )}

      {/* Section 1: Cần xử lý hôm nay */}
      <div>
        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          Cần xử lý hôm nay
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Link href="/contacts" className="group block">
            <div
              className="flex items-center gap-3 border border-border bg-panel p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors group-hover:bg-muted/40"
              style={{ borderLeft: '3px solid #ef4444', borderRadius: '0 8px 8px 0' }}
            >
              <Mail size={22} className="shrink-0" style={{ color: '#ef4444' }} />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-text">
                  {ready && counts.contactNew > 0
                    ? `${counts.contactNew} liên hệ mới`
                    : 'Liên hệ'}
                </div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">
                  {ready && counts.contactNew > 0
                    ? 'Chưa có người xử lý'
                    : 'Tất cả đã được xử lý'}
                </div>
              </div>
              <ArrowRight size={14} className="ml-auto shrink-0 text-muted-foreground" />
            </div>
          </Link>

          <Link href="/quotes" className="group block">
            <div
              className="flex items-center gap-3 border border-border bg-panel p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors group-hover:bg-muted/40"
              style={{ borderLeft: '3px solid #f59e0b', borderRadius: '0 8px 8px 0' }}
            >
              <FileText size={22} className="shrink-0" style={{ color: '#f59e0b' }} />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-text">
                  {ready && counts.quoteNew > 0
                    ? `${counts.quoteNew} báo giá đang chờ`
                    : 'Yêu cầu báo giá'}
                </div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">
                  {ready && counts.quoteNew > 0 ? 'Chưa phản hồi' : 'Tất cả trong hạn'}
                </div>
              </div>
              <ArrowRight size={14} className="ml-auto shrink-0 text-muted-foreground" />
            </div>
          </Link>
        </div>
      </div>

      {/* Section 2: Nội dung website */}
      <div>
        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          Nội dung website
        </p>
        <div className="grid gap-2.5 sm:grid-cols-3">
          <ContentCard
            icon={<ImageIcon size={24} className="text-muted-foreground" />}
            title="Banner"
            subtitle={counts.bannerTotal !== null ? `${counts.bannerTotal} đang hiển thị` : undefined}
            actionLabel="Tạo banner"
            actionHref="/banners/new"
            browseHref="/banners"
          />
          <ContentCard
            icon={<FileText size={24} className="text-muted-foreground" />}
            title="Trang nội dung"
            actionLabel="Tạo trang"
            actionHref="/page-contents/new"
            browseHref="/page-contents"
          />
          <ContentCard
            icon={<MenuIcon size={24} className="text-muted-foreground" />}
            title="Menu điều hướng"
            subtitle={counts.menuTotal !== null ? `${counts.menuTotal} menu đang dùng` : undefined}
            actionLabel="Quản lý"
            actionHref="/menu"
          />
        </div>
      </div>

      {/* Section 3: Dịch vụ & Dự án */}
      <div>
        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          Dịch vụ & Dự án
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <ResourceCard
            icon={<Briefcase size={22} className="shrink-0 text-muted-foreground" />}
            title="Dịch vụ"
            subtitle={counts.serviceTotal !== null ? `${counts.serviceTotal} đang hiển thị` : undefined}
            createHref="/services/new"
            listHref="/services"
          />
          <ResourceCard
            icon={<Building2 size={22} className="shrink-0 text-muted-foreground" />}
            title="Dự án"
            subtitle={counts.projectTotal !== null ? `${counts.projectTotal} đang hiển thị` : undefined}
            createHref="/projects/new"
            listHref="/projects"
          />
        </div>
      </div>
    </section>
  );
}

function ContentCard({
  icon,
  title,
  subtitle,
  actionLabel,
  actionHref,
  browseHref,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  actionLabel: string;
  actionHref: string;
  browseHref?: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-border bg-panel px-4 py-4 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      {browseHref ? (
        <Link href={browseHref} className="transition-opacity hover:opacity-70">
          {icon}
        </Link>
      ) : (
        icon
      )}
      <div className="mt-1.5 text-[13px] font-medium text-text">{title}</div>
      {subtitle && (
        <div className="mt-0.5 text-[11px] text-muted-foreground">{subtitle}</div>
      )}
      <Link
        href={actionHref}
        className="mt-3 inline-flex items-center justify-center rounded border border-border px-2.5 py-1 text-[11px] font-medium text-text transition-colors hover:bg-muted"
      >
        {actionLabel}
      </Link>
    </div>
  );
}

function ResourceCard({
  icon,
  title,
  subtitle,
  createHref,
  listHref,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  createHref: string;
  listHref: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-panel px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      {icon}
      <Link href={listHref} className="min-w-0 flex-1 transition-opacity hover:opacity-70">
        <div className="text-[13px] font-medium text-text">{title}</div>
        {subtitle && (
          <div className="text-[11px] text-muted-foreground">{subtitle}</div>
        )}
      </Link>
      <Link
        href={createHref}
        className="inline-flex shrink-0 items-center justify-center rounded bg-primary px-3 py-1.5 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Thêm
      </Link>
    </div>
  );
}

import Link from 'next/link';

import { HtmlContent } from '@/components/content/HtmlContent';
import { Container } from '@/components/ui/Container';
import { ContactForm } from '@/features/contact-request/ContactForm';
import { ContactInfo, ContactMapEmbed } from '@/features/contact-request/ContactInfo';
import { getPublicValue } from '@/features/site-shell/site-shell.public';
import { getPublicPageContentBySlug } from '@/lib/api/public-page-contents';
import { getPublicServiceBySlug } from '@/lib/api/public-services';
import { getPublicSiteShell } from '@/lib/api/public-site-shell';
import { emptyPublicBannersForPlacement, getPublicBannersForPlacement } from '@/lib/public-banner-placement';
import { resolvePublicFileSource } from '@/lib/public-file';

type ContactPageProps = {
  searchParams?: Promise<{
    'dich-vu'?: string | string[];
  }>;
};

type IconProps = {
  className?: string;
};

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

function ArrowRightIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function PhoneIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="M22 17v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.4 2.1L8 9.5a16 16 0 0 0 6.5 6.5l1.2-1.2a2 2 0 0 1 2.1-.4c.8.3 1.6.5 2.5.6A2 2 0 0 1 22 17Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function getSingleSearchParam(value: string | string[] | undefined) {
  const rawValue = Array.isArray(value) ? value[0] : value;
  return rawValue?.trim() || '';
}

function normalizePhoneHref(value: string | null) {
  if (!value) return null;
  const normalized = value.replace(/[^\d+]/g, '');
  return normalized ? `tel:${normalized}` : null;
}

function ContactHeroVisual({
  imageSource,
  title
}: {
  imageSource: string | null;
  title: string;
}) {
  if (!imageSource) return null;

  return (
    <img
      alt={title}
      className="aspect-[16/10] w-full rounded-sm border border-borderBlue object-cover shadow-soft"
      decoding="async"
      src={imageSource}
    />
  );
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedSearchParams = await searchParams;
  const serviceSlug = getSingleSearchParam(resolvedSearchParams?.['dich-vu']);

  const [shell, pageContent, serviceContext, heroBannersResponse] = await Promise.all([
    getPublicSiteShell().catch(() => ({
      company_info: null,
      social_links: [],
      header_menu: null,
      footer_quick_menu: null,
      footer_support_menu: null,
      footer_legal_menu: null
    })),
    getPublicPageContentBySlug('lien-he').then((response) => response.page_content).catch(() => null),
    serviceSlug
      ? getPublicServiceBySlug(serviceSlug)
          .then((response) => ({
            slug: response.service.slug,
            title: response.service.title
          }))
          .catch(() => null)
      : Promise.resolve(null),
    getPublicBannersForPlacement('CONTACT_HERO').catch(() =>
      emptyPublicBannersForPlacement('CONTACT_HERO')
    )
  ]);

  const title = pageContent?.title?.trim() || 'Liên hệ với chúng tôi';
  const excerpt =
    pageContent?.excerpt?.trim() ||
    'Gửi thông tin nhu cầu, Song Thanh sẽ phản hồi qua hotline, email hoặc form liên hệ.';
  const publicHotline = getPublicValue(shell.company_info?.hotline);
  const hotlineHref = normalizePhoneHref(publicHotline);
  const heroImageSource = resolvePublicFileSource(heroBannersResponse.items[0]?.image_file ?? null);
  const hasHeroImage = Boolean(heroImageSource);

  return (
    <div className="overflow-x-hidden bg-[oklch(0.995_0.004_248)] text-secondary">
      <section className="border-b border-borderBlue bg-[oklch(0.995_0.004_248)]">
        <Container className="px-6 py-8 lg:px-8 lg:py-12" size="wide">
          <nav aria-label="Breadcrumb" className="type-body-sm flex flex-wrap items-center gap-2 font-medium text-body">
            <Link className={`transition-colors hover:text-primary ${FOCUS_RING}`} href="/">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-secondary">Liên hệ</span>
          </nav>

          <div
            className={[
              'mt-7 grid gap-10',
              hasHeroImage
                ? 'lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.75fr)] lg:items-center'
                : 'lg:max-w-[980px]'
            ].join(' ')}
          >
            <div>
              <p className="type-eyebrow text-primary">Hỗ trợ khách hàng</p>
              <h1 className="mt-4 max-w-[16ch] text-balance font-display text-[40px] font-extrabold leading-[1.08] text-secondary sm:text-[48px] lg:text-[56px]">
                {title}
              </h1>
              <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.65] text-body">{excerpt}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  className={`type-button-lg inline-flex min-h-12 items-center justify-center rounded-xs bg-primary px-6 text-[oklch(0.99_0.006_248)] shadow-action transition-colors hover:bg-primaryStrong ${FOCUS_RING}`}
                  href="#gui-yeu-cau"
                >
                  Gửi yêu cầu
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </a>
                {publicHotline && hotlineHref ? (
                  <a
                    className={`type-button-lg inline-flex min-h-12 items-center justify-center rounded-xs border border-primary/25 bg-[oklch(0.99_0.006_248)] px-6 text-primaryStrong transition-colors hover:border-primary hover:bg-primarySoft/60 ${FOCUS_RING}`}
                    href={hotlineHref}
                  >
                    <PhoneIcon className="mr-2 h-4 w-4" />
                    {publicHotline}
                  </a>
                ) : null}
              </div>
            </div>

            {hasHeroImage ? <ContactHeroVisual imageSource={heroImageSource} title={title} /> : null}
          </div>
        </Container>
      </section>

      {pageContent?.content_html?.trim() ? (
        <section className="bg-[oklch(0.972_0.011_246)] py-10">
          <Container size="narrow">
            <div className="rounded-sm border border-borderBlue bg-[oklch(0.995_0.004_248)] p-6 shadow-soft lg:p-8">
              <HtmlContent html={pageContent.content_html} />
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-[oklch(0.972_0.011_246)] pb-16 pt-12" id="gui-yeu-cau">
        <Container className="grid items-start gap-8 lg:grid-cols-[728px_minmax(0,1fr)]" size="wide">
          <ContactForm serviceContext={serviceContext} />
          <ContactInfo companyInfo={shell.company_info} />
        </Container>
      </section>

      <section className="bg-[oklch(0.995_0.004_248)]">
        <ContactMapEmbed companyInfo={shell.company_info} />
      </section>
    </div>
  );
}

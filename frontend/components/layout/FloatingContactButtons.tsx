'use client';

import { type ReactNode, useMemo } from 'react';

import {
  getPublicSocialLinks,
  getPublicValue
} from '@/features/site-shell/site-shell.public';
import { useSiteShell } from '@/features/site-shell/SiteShellProvider';
import type { PublicSiteShellResponse } from '@/types/contracts/public-site-shell';
import {
  ArrowUpIcon,
  PhoneIcon,
  RequestListIcon
} from '@/components/ui/ContactIcons';
import { SocialBrandIcon } from '@/components/ui/SocialBrandIcons';

type FloatingContactButtonsProps = {
  shell: PublicSiteShellResponse;
};

type FloatingAction = {
  badge?: string;
  id: string;
  href?: string;
  label: string;
  icon: ReactNode;
  onClick?: () => void;
};

type PublicFloatingSocialLink = ReturnType<typeof getPublicSocialLinks>[number];

const DESKTOP_FLOATING_SOCIAL_PLATFORMS = [
  'zalo',
  'messenger',
  'facebook',
  'whatsapp',
  'telegram'
];

const MOBILE_FLOATING_SOCIAL_PLATFORMS = ['zalo'];

function normalizeHotlineHref(value: string | null) {
  if (!value) {
    return null;
  }

  const normalized = value.replace(/[^\d+]/g, '');
  return normalized ? `tel:${normalized}` : null;
}

function isSupportedFloatingPlatform(platform: string, supportedPlatforms: string[]) {
  return supportedPlatforms.includes(platform);
}

function getPreferredSocialActions(
  socialLinks: PublicFloatingSocialLink[],
  supportedPlatforms: string[]
) {
  const visiblePlatforms = new Set<string>();

  return socialLinks.filter((socialLink) => {
    if (
      !isSupportedFloatingPlatform(socialLink.platform, supportedPlatforms) ||
      visiblePlatforms.has(socialLink.platform)
    ) {
      return false;
    }

    visiblePlatforms.add(socialLink.platform);
    return true;
  });
}

function buildSocialAction(socialLink: PublicFloatingSocialLink): FloatingAction {
  return {
    id: `social-${socialLink.platform}-${socialLink.id}`,
    href: socialLink.url,
    label: socialLink.platform_label,
    icon: <SocialBrandIcon className="h-6 w-6" platform={socialLink.platform} />
  };
}

function renderBadge(value: string | undefined) {
  if (!value) {
    return null;
  }

  return (
    <span className="absolute -right-1.5 -top-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[11px] font-extrabold leading-none text-[oklch(0.99_0.006_248)]">
      {value}
    </span>
  );
}

function FloatingActionButton({
  action,
  className
}: {
  action: FloatingAction;
  className: string;
}) {
  if (action.href) {
    const isExternal =
      action.href.startsWith('http://') || action.href.startsWith('https://');

    return (
      <a
        aria-label={action.label}
        className={className}
        href={action.href}
        rel={isExternal ? 'noreferrer' : undefined}
        target={isExternal ? '_blank' : undefined}
        title={action.label}
      >
        {action.icon}
        {renderBadge(action.badge)}
      </a>
    );
  }

  return (
    <button
      aria-label={action.label}
      className={className}
      onClick={action.onClick}
      title={action.label}
      type="button"
    >
      {action.icon}
      {renderBadge(action.badge)}
    </button>
  );
}

export function FloatingContactButtons({
  shell
}: FloatingContactButtonsProps) {
  const { is_quote_modal_open, openQuoteRequest, quote_request_count } = useSiteShell();

  const quoteAction = useMemo<FloatingAction | null>(() => {
    if (quote_request_count === 0) {
      return null;
    }

    return {
      badge: quote_request_count > 99 ? '99+' : String(quote_request_count),
      id: 'quote-request-list',
      label: `Mở danh sách yêu cầu, hiện có ${quote_request_count} sản phẩm`,
      icon: <RequestListIcon className="h-6 w-6" />,
      onClick: () => openQuoteRequest()
    };
  }, [openQuoteRequest, quote_request_count]);

  const { desktopActions, mobileActions } = useMemo(() => {
    const publicSocialLinks = getPublicSocialLinks(shell.social_links);
    const desktopItems: FloatingAction[] = [];
    const mobileItems: FloatingAction[] = [];
    const hotline = getPublicValue(shell.company_info?.hotline);
    const hotlineHref = normalizeHotlineHref(hotline);

    if (quoteAction) {
      desktopItems.push(quoteAction);
      mobileItems.push(quoteAction);
    }

    if (hotline && hotlineHref) {
      desktopItems.push({
        id: 'hotline',
        href: hotlineHref,
        label: `Gọi hotline ${hotline}`,
        icon: <PhoneIcon className="h-6 w-6" />
      });
    }

    for (const socialLink of getPreferredSocialActions(
      publicSocialLinks,
      DESKTOP_FLOATING_SOCIAL_PLATFORMS
    )) {
      desktopItems.push(buildSocialAction(socialLink));
    }

    for (const socialLink of getPreferredSocialActions(
      publicSocialLinks,
      MOBILE_FLOATING_SOCIAL_PLATFORMS
    )) {
      mobileItems.push(buildSocialAction(socialLink));
    }

    desktopItems.push({
      id: 'back-to-top',
      label: 'Lên đầu trang',
      icon: <ArrowUpIcon className="h-5 w-5" />,
      onClick: () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    return {
      desktopActions: desktopItems,
      mobileActions: mobileItems
    };
  }, [quoteAction, shell.company_info?.hotline, shell.social_links]);

  if (is_quote_modal_open || (desktopActions.length === 0 && mobileActions.length === 0)) {
    return null;
  }

  const baseActionClassName =
    'relative inline-flex items-center justify-center rounded-full bg-[oklch(0.99_0.006_248)] text-primaryStrong shadow-[0_8px_20px_rgba(6,40,92,0.18)] ring-1 ring-black/5 transition duration-200 ease-out hover:scale-110 hover:shadow-[0_12px_28px_rgba(6,40,92,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
  const desktopActionClassName = `${baseActionClassName} h-12 w-12`;
  const mobileActionClassName = `${baseActionClassName} h-12 w-12`;

  return (
    <>
      {mobileActions.length > 0 ? (
        <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2 md:hidden">
          {mobileActions.map((action) => (
            <FloatingActionButton
              action={action}
              className={mobileActionClassName}
              key={action.id}
            />
          ))}
        </div>
      ) : null}

      {desktopActions.length > 0 ? (
        <div className="fixed bottom-7 right-7 z-40 hidden flex-col items-end gap-2 md:flex">
          {desktopActions.map((action) => (
            <FloatingActionButton
              action={action}
              className={desktopActionClassName}
              key={action.id}
            />
          ))}
        </div>
      ) : null}
    </>
  );
}

import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';

import '@/styles/globals.css';

import { PublicShell } from '@/components/layout/PublicShell';
import { getPublicSiteShell } from '@/lib/api/public-site-shell';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['400', '500', '600', '700']
});

const manrope = Manrope({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-manrope',
  weight: ['600', '700', '800']
});

export const metadata: Metadata = {
  title: 'Song Thanh',
  description: 'Song Thanh'
};

const publicApiOrigin = (() => {
  const base =
    process.env.NEXT_PUBLIC_API_BASE_URL ?? process.env.API_BASE_URL ?? '';
  try {
    return base ? new URL(base).origin : null;
  } catch {
    return null;
  }
})();

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const shell = await getPublicSiteShell().catch(() => ({
    company_info: null,
    social_links: [],
    header_menu: null,
    footer_quick_menu: null,
    footer_support_menu: null,
    footer_legal_menu: null
  }));

  return (
    <html className={`${inter.variable} ${manrope.variable}`} lang="vi">
      <head>
        {publicApiOrigin ? (
          <>
            <link href={publicApiOrigin} rel="preconnect" crossOrigin="anonymous" />
            <link href={publicApiOrigin} rel="dns-prefetch" />
          </>
        ) : null}
      </head>
      <body>
        <PublicShell shell={shell}>{children}</PublicShell>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { introScript } from '@/lib/intro';
import { profile } from '@/data/profile';
import { localize } from '@/lib/localize';
import './fonts.css';
import './globals.css';

const fullName = `${profile.name.first} ${profile.name.last}`;
const title = `${fullName} · ${localize(profile.role, 'vi')}`;
const description = `Portfolio của ${fullName}: AI, bảo mật, dự án, học vấn và cách liên hệ.`;

export const metadata: Metadata = { title, description, openGraph: { type: 'website', title, description } };
export const viewport: Viewport = { themeColor: '#020402', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // script trong head có thể thêm class trước khi React chạy, nên bỏ cảnh báo lệch ở thẻ html
    <html lang="vi" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: introScript }} /></head>
      <body>{children}</body>
    </html>
  );
}

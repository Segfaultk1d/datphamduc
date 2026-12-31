import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { profile } from '@/data/profile';
import './fonts.css';
import './globals.css';

const fullName = `${profile.name.first} ${profile.name.last}`;
const title = `${fullName} · ${profile.role}`;
const description = `Portfolio của ${fullName}: AI, bảo mật, dự án, học vấn và cách liên hệ.`;

export const metadata: Metadata = { title, description, openGraph: { type: 'website', title, description } };
export const viewport: Viewport = { themeColor: '#06060E', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

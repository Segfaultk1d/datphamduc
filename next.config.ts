import type { NextConfig } from 'next';

/*
 * GitHub Pages chỉ chạy web tĩnh và đặt trang ở /datphamduc, nên workflow truyền hai biến này.
 * Khi chạy ở máy hoặc trên host có Node.js (cần cho API, AI, database) thì để trống.
 */
const basePath = process.env.BASE_PATH ?? '';

const config: NextConfig = {
  output: process.env.STATIC_EXPORT === 'true' ? 'export' : undefined,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;

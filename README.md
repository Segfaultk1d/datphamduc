# datphamduc

Portfolio cá nhân, viết bằng Next.js, React và TypeScript.

```bash
npm install
npm run dev        # http://localhost:3000, tự cập nhật khi sửa code
npm run typecheck  # kiểm tra kiểu dữ liệu
npm run build      # build bản chính thức
npm start          # chạy bản đã build
```

| Đường dẫn | Vai trò |
| --- | --- |
| `src/data/profile.ts` | Toàn bộ thông tin cá nhân. Mục có `sample: true` là dữ liệu mẫu, điền xong thì xoá |
| `src/data/ui.ts` | Chữ trên nút và nhãn, tiếng Việt và tiếng Anh |
| `src/data/sections.ts` | Tên, số thứ tự, màu các phần và phần nào hiện trên menu |
| `src/app/page.tsx` | Trang chủ, ghép các phần lại |
| `src/app/globals.css` | Màu sắc, bố cục, hiệu ứng glitch |
| `src/components/` | Các thành phần giao diện |
| `src/lib/grid.ts` | Nền canvas |
| `public/projects/` | Ảnh chụp dự án |

Khoá API và mật khẩu database đặt trong `.env.local` (đã được gitignore).

Mỗi lần push lên `main`, GitHub Actions tự build và đăng lên https://segfaultk1d.github.io/datphamduc/.

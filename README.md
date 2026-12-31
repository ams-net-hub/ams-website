# AMS Website

Website tĩnh chính thức của Công ty cổ phần AMS (https://www.ams.com.vn), xây dựng bằng [Astro](https://astro.build) và triển khai trên Cloudflare.

## Chạy trên máy

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # xuất ra thư mục dist/
```

## Cấu trúc

```
src/layouts/Base.astro     # <head>, header, footer dùng chung
src/components/            # Header, Footer, TopBar
src/pages/*.astro          # mỗi file = một trang, giữ URL cũ dạng /ten-trang.html
public/assets/             # CSS, logo, ảnh đối tác
```

## Quy tắc

- Không push thẳng lên `main`; mọi thay đổi qua nhánh + Pull Request.
- Nội dung soạn trên Notion, Claude tạo PR để cập nhật.
- Không commit bí mật (token, mật khẩu, API key).

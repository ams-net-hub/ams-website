// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Tên miền chính: www.ams.com.vn (ams.com.vn chuyển hướng về www)
export default defineConfig({
  site: "https://www.ams.com.vn",
  output: "static",
  // Giữ file dạng /ten-trang.html; Cloudflare Pages phục vụ cả /ten-trang
  build: { format: "file" },
  trailingSlash: "never",
  integrations: [
    sitemap({
      // URL sạch, không đuôi .html (Pages tự chuyển /x.html -> /x)
      serialize(item) {
        item.url = item.url.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
        return item;
      },
    }),
  ],
});

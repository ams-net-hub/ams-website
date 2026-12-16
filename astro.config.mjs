// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ams.net.vn",
  output: "static",
  // Giữ nguyên URL cũ dạng /ten-trang.html
  build: { format: "file" },
  trailingSlash: "never",
});

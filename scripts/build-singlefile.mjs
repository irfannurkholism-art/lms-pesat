import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const exportDir = path.join(rootDir, "export");
const distIndexPath = path.join(distDir, "index.html");

if (!fs.existsSync(distIndexPath)) {
  console.error("dist/index.html tidak ditemukan. Jalankan vite build terlebih dahulu.");
  process.exit(1);
}

let html = fs.readFileSync(distIndexPath, "utf8");
const inlinedFiles = new Set();

// Inline semua stylesheet lokal (/assets/*.css)
html = html.replace(
  /<link\s+[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*\/?>/gi,
  (match, href) => {
    if (/^https?:\/\//i.test(href)) return match;
    const relPath = href.replace(/^\//, "");
    const absPath = path.join(distDir, relPath);
    if (!fs.existsSync(absPath)) return match;
    const css = fs.readFileSync(absPath, "utf8").replace(/<\/style/gi, "<\\/style");
    inlinedFiles.add(absPath);
    return `<style data-cbt-bundle="css">\n${css}\n</style>`;
  }
);

// Tangani urutan atribut href sebelum rel jika ada
html = html.replace(
  /<link\s+[^>]*href=["']([^"']+)["'][^>]*rel=["']stylesheet["'][^>]*\/?>/gi,
  (match, href) => {
    if (/^https?:\/\//i.test(href)) return match;
    const relPath = href.replace(/^\//, "");
    const absPath = path.join(distDir, relPath);
    if (!fs.existsSync(absPath)) return match;
    const css = fs.readFileSync(absPath, "utf8").replace(/<\/style/gi, "<\\/style");
    inlinedFiles.add(absPath);
    return `<style data-cbt-bundle="css">\n${css}\n</style>`;
  }
);

// Hapus tag modulepreload untuk bundle lokal yang sudah di-inline
html = html.replace(
  /<link\s+[^>]*rel=["']modulepreload["'][^>]*href=["']\/?assets\/[^"']+["'][^>]*\/?>\s*/gi,
  ""
);

// Inline semua script module lokal (/assets/*.js) dan sisipkan slot data tertanam
let slotInserted = false;
html = html.replace(
  /<script\s+[^>]*src=["']([^"']+)["'][^>]*><\/script>/gi,
  (match, src) => {
    if (/^https?:\/\//i.test(src)) return match;
    const relPath = src.replace(/^\//, "");
    const absPath = path.join(distDir, relPath);
    if (!fs.existsSync(absPath)) return match;
    const js = fs.readFileSync(absPath, "utf8").replace(/<\/script/gi, "<\\/script");
    inlinedFiles.add(absPath);
    const slot = slotInserted ? "" : "<!-- CBT_EMBEDDED_DATA_SLOT -->\n    ";
    slotInserted = true;
    return `${slot}<script type="module" data-cbt-bundle="js">\n${js}\n</script>`;
  }
);

if (!slotInserted) {
  html = html.replace("</body>", "<!-- CBT_EMBEDDED_DATA_SLOT -->\n  </body>");
}

// Tulis kembali dist/index.html sebagai satu file utuh
fs.writeFileSync(distIndexPath, html, "utf8");

// Simpan salinan siap unggah di export/index.html
fs.mkdirSync(exportDir, { recursive: true });
const exportIndexPath = path.join(exportDir, "index.html");
fs.writeFileSync(exportIndexPath, html, "utf8");

// Hapus file JS/CSS terpisah di dist/assets agar dist/index.html benar-benar mandiri
for (const filePath of inlinedFiles) {
  try {
    fs.unlinkSync(filePath);
  } catch {
    // Abaikan bila sudah terhapus
  }
}

const sizeKb = (Buffer.byteLength(html, "utf8") / 1024).toFixed(1);
console.log(
  `✓ Single-file standalone HTML selesai dibuat (${sizeKb} kB): dist/index.html & export/index.html`
);

import fs   from "fs";
import path from "path";
import matter from "gray-matter";

const PRODUK_DIR = path.join(process.cwd(), "content/produk");
const BLOG_DIR   = path.join(process.cwd(), "content/blog");

export function getProductList() {
  if (!fs.existsSync(PRODUK_DIR)) return [];
  return fs.readdirSync(PRODUK_DIR)
    .filter(f => f.endsWith(".md"))
    .map(filename => {
      const { data } = matter(fs.readFileSync(path.join(PRODUK_DIR, filename), "utf8"));
      return { ...data, _sys: { filename: filename.replace(".md", "") } };
    });
}

export function getProductBySlug(slug) {
  const fp = path.join(PRODUK_DIR, `${slug}.md`);
  if (!fs.existsSync(fp)) return null;
  const { data } = matter(fs.readFileSync(fp, "utf8"));
  return { ...data, _sys: { filename: slug } };
}

export function getBlogList() {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs.readdirSync(BLOG_DIR)
    .filter(f => f.endsWith(".md"))
    .map(filename => {
      const { data } = matter(fs.readFileSync(path.join(BLOG_DIR, filename), "utf8"));
      return { ...data, _sys: { filename: filename.replace(".md", "") } };
    })
    .filter(p => p.published)
    .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
}

export function getBlogBySlug(slug) {
  const fp = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(fp)) return null;
  const { data, content } = matter(fs.readFileSync(fp, "utf8"));
  return { ...data, content, _sys: { filename: slug } };
}

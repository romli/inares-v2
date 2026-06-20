import Layout from "../../components/Layout";
import Link from "next/link";
import { getBlogList, getBlogBySlug } from "../../lib/products";
import { parseMarkdownToJSX } from "../../lib/markdown";
import { CaretRight } from "@phosphor-icons/react";

function formatTgl(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("id-ID", { day:"numeric", month:"long", year:"numeric" });
}

export default function DetailBlog({ post }) {
  if (!post) return (
    <Layout>
      <div className="mx-auto max-w-[1140px] px-6 py-16 text-center">
        <p>Artikel tidak ditemukan.</p>
        <Link href="/blog" className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-bold no-underline transition-all duration-200 hover:shadow-sm">
          Kembali ke Blog
        </Link>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="mx-auto max-w-[1140px] px-6 pt-10">
        {/* Breadcrumb */}
        <div className="mb-5 flex items-center gap-2 text-xs text-[var(--color-muted)]">
          <Link href="/" className="text-[var(--color-sage)] no-underline hover:underline">Home</Link>
          <CaretRight size={12} weight="bold" />
          <Link href="/blog" className="text-[var(--color-sage)] no-underline hover:underline">Blog</Link>
          <CaretRight size={12} weight="bold" />
          <span>{post.judul}</span>
        </div>

        <div className="mx-auto max-w-[720px]">
          {post.kategori && (
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.5px] text-[var(--color-sage)]">
              {post.kategori}
            </div>
          )}
          <h1 className="text-[clamp(24px,4vw,36px)] font-bold tracking-tight">{post.judul}</h1>
          <div className="mb-7 mt-2 text-xs text-[var(--color-muted)]">
            Inares &middot; {formatTgl(post.tanggal)}
          </div>
          {post.foto_sampul && (
            <img
              src={post.foto_sampul}
              alt={post.judul}
              className="mb-8 w-full rounded-2xl border border-[var(--color-border)] object-cover"
              style={{maxHeight:480}}
            />
          )}

          {/* Prose content */}
          <div className="prose-custom text-sm leading-relaxed text-[var(--color-charcoal)]" style={{paddingBottom:60}}>
            {parseMarkdownToJSX(post.content)}
          </div>

          <div className="mb-12 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-bold no-underline transition-all duration-200 hover:shadow-sm"
            >
              Kembali ke Blog
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export async function getStaticPaths() {
  try {
    const posts = getBlogList();
    return {
      paths: posts.map(p => ({ params: { slug: p._sys.filename } })),
      fallback: true,
    };
  } catch {
    return { paths: [], fallback: true };
  }
}

export async function getStaticProps({ params }) {
  try {
    const post = getBlogBySlug(params.slug);
    return { props: { post: post || null } };
  } catch {
    return { props: { post: null } };
  }
}

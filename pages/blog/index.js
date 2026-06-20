import Layout from "../../components/Layout";
import Link from "next/link";
import { getBlogList } from "../../lib/products";
import { ArrowRight } from "@phosphor-icons/react";

function formatTgl(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("id-ID", { day:"numeric", month:"long", year:"numeric" });
}

export default function BlogIndex({ posts }) {
  return (
    <Layout>
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="pt-10 pb-2">
          <h1 className="text-[clamp(26px,4vw,36px)] font-bold tracking-tight">Blog Inares</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">Tips merawat bedding, inspirasi kamar, dan info produk terbaru.</p>
        </div>

        {posts.length > 0 ? (
          <div className="mx-auto mb-12 grid max-w-[700px] gap-6">
            {posts.map((p) => {
              const slug = p._sys?.filename || "";
              return (
                <article
                  key={slug}
                  className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  {p.foto_sampul && (
                    <img
                      src={p.foto_sampul}
                      alt={p.judul}
                      className="h-[200px] w-full object-cover"
                    />
                  )}
                  <div className="p-6">
                    {p.kategori && (
                      <span className="inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-sage-light)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-sage)]">
                        {p.kategori}
                      </span>
                    )}
                    <h2 className="mt-2 text-base font-bold">
                      <Link href={`/blog/${slug}`} className="text-[var(--color-charcoal)] no-underline hover:text-[var(--color-sage)]">
                        {p.judul}
                      </Link>
                    </h2>
                    {p.tanggal && (
                      <div className="mt-1 text-[11px] text-[var(--color-muted)]">{formatTgl(p.tanggal)}</div>
                    )}
                    {p.excerpt && (
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{p.excerpt}</p>
                    )}
                    <Link
                      href={`/blog/${slug}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-sage)] no-underline hover:underline"
                    >
                      Baca selengkapnya
                      <ArrowRight size={12} weight="bold" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mb-12 py-16 text-center text-[var(--color-muted)]">
            <p>Belum ada artikel. Nantikan tips &amp; inspirasi terbaru dari Inares.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}

export async function getStaticProps() {
  try {
    const posts = getBlogList().filter(p => p.published !== false);
    return { props: { posts } };
  } catch {
    return { props: { posts: [] } };
  }
}

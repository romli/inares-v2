import Layout from "../../components/Layout";
import Link from "next/link";
import { getProductList, getProductBySlug } from "../../lib/products";
import { WhatsappLogo, CaretRight } from "@phosphor-icons/react";

const WA = process.env.NEXT_PUBLIC_WA_NUMBER || "6285643383884";
function formatRp(n) { return "Rp " + Number(n).toLocaleString("id-ID"); }

export default function DetailProduk({ produk }) {
  if (!produk) return (
    <Layout>
      <div className="mx-auto max-w-[1140px] px-6 py-16 text-center">
        <p>Produk tidak ditemukan.</p>
        <Link href="/katalog" className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-bold no-underline transition-all duration-200 hover:shadow-sm">
          Kembali ke Katalog
        </Link>
      </div>
    </Layout>
  );

  const waMsg = encodeURIComponent(`Halo Inares, saya tertarik dengan produk *${produk.nama_produk}*. Boleh info motif & harga yang ready?`);

  return (
    <Layout>
      <div className="mx-auto max-w-[1140px] px-6 pt-10">
        {/* Breadcrumb */}
        <div className="mb-5 flex items-center gap-2 text-xs text-[var(--color-muted)]">
          <Link href="/" className="text-[var(--color-sage)] no-underline hover:underline">Home</Link>
          <CaretRight size={12} weight="bold" />
          <Link href="/katalog" className="text-[var(--color-sage)] no-underline hover:underline">Katalog</Link>
          <CaretRight size={12} weight="bold" />
          <span>{produk.nama_produk}</span>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2" style={{paddingBottom:60}}>
          {/* Image */}
          <div>
            <img
              src={produk.foto_utama || "https://placehold.co/600x450/f3ece0/b8834a?text=Inares"}
              alt={produk.nama_produk}
              className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg2)]"
            />
          </div>

          {/* Info */}
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              {produk.kategori && <span className="inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-sage-light)] px-2.5 py-1 text-xs font-semibold text-[var(--color-sage)]">{produk.kategori}</span>}
              {produk.bahan && <span className="inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-bg2)] px-2.5 py-1 text-xs font-semibold text-[var(--color-muted)]">{produk.bahan}</span>}
              {produk.best_seller && <span className="inline-block rounded-full bg-[var(--color-sage)] px-2.5 py-1 text-xs font-bold text-white">Best Seller</span>}
            </div>

            <h1 className="text-[clamp(24px,4vw,32px)] font-bold tracking-tight">{produk.nama_produk}</h1>

            <div className="my-4 text-[clamp(22px,3vw,28px)] font-bold text-[var(--color-sage)]">
              {produk.harga_mulai > 0 ? formatRp(produk.harga_mulai) : "Hubungi Admin"}
              {produk.harga_normal > 0 && (
                <span className="ml-2 text-sm font-normal text-[var(--color-muted)] line-through">{formatRp(produk.harga_normal)}</span>
              )}
            </div>

            {produk.ukuran && (
              <div className="mb-4">
                <div className="mb-1.5 text-xs font-bold">Ukuran Tersedia:</div>
                <div className="flex flex-wrap gap-1.5">
                  {produk.ukuran.split(",").map((u) => (
                    <span key={u} className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs">
                      {u.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {produk.deskripsi && (
              <p className="mb-5 text-sm leading-relaxed text-[var(--color-muted)]">{produk.deskripsi}</p>
            )}

            <a
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-sage)] px-6 py-3 text-sm font-bold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              href={`https://wa.me/${WA}?text=${waMsg}`}
              target="_blank"
              rel="noopener"
            >
              <WhatsappLogo size={16} weight="fill" />
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export async function getStaticPaths() {
  const produk = getProductList().filter(p => p.aktif !== false);
  return { paths: produk.map(p => ({ params: { slug: p._sys.filename } })), fallback: false };
}

export async function getStaticProps({ params }) {
  const produk = getProductBySlug(params.slug);
  return { props: { produk: produk || null } };
}

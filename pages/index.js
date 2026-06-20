import Layout from "../components/Layout";
import Link from "next/link";
import { getProductList } from "../lib/products";
import { WhatsappLogo, ArrowRight, Star, ShoppingBagOpen, Ruler, Package } from "@phosphor-icons/react";

const WA = process.env.NEXT_PUBLIC_WA_NUMBER || "6285643383884";

function formatRp(n) {
  return "Rp " + Number(n).toLocaleString("id-ID");
}

export default function Home({ bestSeller }) {
  return (
    <Layout>
      {/* HERO */}
      <section className="mx-auto max-w-[1140px] px-6 pt-24 pb-8">
        <div className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-12">
          <div className="mb-3 inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-sage-light)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-[var(--color-sage)]">
            New Collection 2026
          </div>
          <h1 className="max-w-[640px] text-[clamp(28px,5vw,48px)] font-bold leading-[1.1] tracking-tight text-[var(--color-charcoal)]">
            Homebedding Nyaman<br />
            <span className="text-[var(--color-sage)]">untuk Keluarga</span>
          </h1>
          <p className="mt-3 max-w-[480px] text-base leading-relaxed text-[var(--color-muted)] md:text-[17px]">
            Sprei, bedcover, serta sarung bantal &amp; guling dengan bahan lembut, jahitan rapi, dan motif yang selalu update.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/katalog"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-sage)] px-5 py-3 text-sm font-bold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              Lihat Katalog
              <ArrowRight size={16} weight="bold" />
            </Link>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-sm font-bold text-[var(--color-charcoal)] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              href={`https://wa.me/${WA}?text=Halo%20Inares%2C%20saya%20mau%20order.`}
              target="_blank"
              rel="noopener"
            >
              <WhatsappLogo size={16} weight="fill" className="text-[var(--color-wa)]" />
              Quick Order
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-5 text-xs font-medium text-[var(--color-muted)]">
            <span className="inline-flex items-center gap-1">
              <Star size={14} weight="fill" className="text-amber-400" /> Rating 5.0
            </span>
            <span className="inline-flex items-center gap-1">
              <ShoppingBagOpen size={14} weight="bold" /> 269+ Terjual
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={14} weight="bold" /> Yogyakarta
            </span>
            <a href="https://shopee.co.id/inaresofficial" target="_blank" rel="noopener" className="text-[var(--color-sage)] hover:underline">
              Shopee
            </a>
            <a href="https://www.tokopedia.com/inaresofficial" target="_blank" rel="noopener" className="text-[var(--color-sage)] hover:underline">
              Tokopedia
            </a>
          </div>
        </div>
      </section>

      {/* BEST SELLER */}
      <section className="mx-auto max-w-[1140px] px-6 py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[clamp(20px,3vw,26px)] font-bold tracking-tight">Best Seller</h2>
            <p className="text-sm text-[var(--color-muted)]">Favorit pelanggan Inares minggu ini.</p>
          </div>
          <Link
            href="/katalog"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-bold no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            Lihat Semua
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        {bestSeller.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bestSeller.slice(0, 3).map((p) => {
              const waMsg = encodeURIComponent(`Halo Inares, saya tertarik dengan produk *${p.nama_produk}*. Boleh info motif & harga yang ready?`);
              return (
                <div
                  key={p._sys.filename}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <img
                    className="h-[200px] w-full object-cover bg-[var(--color-bg2)]"
                    src={p.foto_utama || "https://placehold.co/400x300/f3ece0/b8834a?text=Inares"}
                    alt={p.nama_produk}
                    loading="lazy"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-sm font-bold">{p.nama_produk}</h3>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {p.kategori && <span className="inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-sage-light)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-sage)]">{p.kategori}</span>}
                      {p.bahan && <span className="inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-bg2)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-muted)]">{p.bahan}</span>}
                      {p.best_seller && <span className="inline-block rounded-full bg-[var(--color-sage)] px-2 py-0.5 text-[10px] font-bold text-white">Best Seller</span>}
                    </div>
                    <div className="mt-2 text-base font-bold text-[var(--color-sage)]">
                      {p.harga_mulai > 0 ? `Mulai ${formatRp(p.harga_mulai)}` : "Hubungi Admin"}
                    </div>
                    <div className="mt-auto flex gap-2 pt-3">
                      <Link
                        href={`/katalog/${p._sys.filename}`}
                        className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-bold no-underline transition-all duration-200 hover:shadow-sm"
                      >
                        Detail
                      </Link>
                      <a
                        className="inline-flex items-center justify-center gap-1 rounded-full bg-[var(--color-wa)] px-3 py-1.5 text-xs font-bold text-white no-underline transition-all duration-200 hover:shadow-md"
                        href={`https://wa.me/${WA}?text=${waMsg}`}
                        target="_blank"
                        rel="noopener"
                      >
                        <WhatsappLogo size={12} weight="fill" />
                        WA
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center text-[var(--color-muted)]">
            <p className="mb-4">Produk segera hadir.</p>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-bold no-underline transition-all duration-200 hover:shadow-md"
              href={`https://wa.me/${WA}`}
              target="_blank"
              rel="noopener"
            >
              <WhatsappLogo size={16} weight="fill" className="text-[var(--color-wa)]" />
              Tanya via WhatsApp
            </a>
          </div>
        )}
      </section>

      {/* CARA ORDER STEPS */}
      <section className="mx-auto max-w-[1140px] px-6 py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[clamp(20px,3vw,26px)] font-bold tracking-tight">Cara Order</h2>
            <p className="text-sm text-[var(--color-muted)]">Simpel &amp; cepat, dibantu admin sampai selesai.</p>
          </div>
          <Link
            href="/cara-order"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-bold no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            Detail
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "1", title: "Pilih Produk", desc: "Browse katalog, pilih sesuai ukuran kasur Anda." },
            { n: "2", title: "Klik WhatsApp", desc: "Tombol WA sudah terisi nama produk otomatis." },
            { n: "3", title: "Pilih Motif", desc: "Admin kirim foto motif yang ready stok." },
            { n: "4", title: "Dikirim!", desc: "Pesanan diproses dan dikirim ke alamat Anda." },
          ].map((s) => (
            <div
              key={s.n}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mx-auto mb-3 flex size-[42px] items-center justify-center rounded-full border-2 border-[var(--color-sage)] bg-[var(--color-sage-light)] text-lg font-bold text-[var(--color-sage)]">
                {s.n}
              </div>
              <h3 className="text-sm font-bold">{s.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG CTA */}
      <section className="mx-auto max-w-[1140px] px-6 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">
          <div>
            <div className="mb-1 text-xs font-bold text-[var(--color-sage)]">Blog Inares</div>
            <h3 className="text-lg font-bold">Tips merawat sprei &amp; inspirasi kamar</h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">Artikel seputar perawatan bedding, inspirasi kamar, dan info produk terbaru.</p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-sage)] px-5 py-3 text-sm font-bold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Baca Blog
            <ArrowRight size={16} weight="bold" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}

function MapPin(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={props.size || 14}
      height={props.size || 14}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export async function getStaticProps() {
  const allProduk = getProductList();
  const bestSeller = allProduk.filter((p) => p.best_seller && p.aktif !== false).slice(0, 6);
  return { props: { bestSeller } };
}

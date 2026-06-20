import Layout from "../../components/Layout";
import Link from "next/link";
import { useState } from "react";
import { getProductList } from "../../lib/products";
import { WhatsappLogo, MagnifyingGlass, Funnel } from "@phosphor-icons/react";

const WA = process.env.NEXT_PUBLIC_WA_NUMBER || "6285643383884";
function formatRp(n) { return "Rp " + Number(n).toLocaleString("id-ID"); }

export default function KatalogPage({ produk, kategoriList }) {
  const [aktifKat, setAktifKat] = useState("Semua");
  const [search, setSearch] = useState("");

  const filtered = produk.filter((p) => {
    const matchKat = aktifKat === "Semua" || p.kategori === aktifKat;
    const matchSearch = !search || p.nama_produk?.toLowerCase().includes(search.toLowerCase()) || (p.bahan || "").toLowerCase().includes(search.toLowerCase());
    return matchKat && matchSearch;
  });

  return (
    <Layout>
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="pt-10 pb-2">
          <h1 className="text-[clamp(26px,4vw,36px)] font-bold tracking-tight">Katalog Produk</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">Pilih produk, klik WhatsApp, admin bantu proses pesanan.</p>
        </div>

        {/* Filters */}
        <div className="mt-5 mb-3 flex flex-wrap items-center gap-2">
          {["Semua", ...kategoriList].map((k) => (
            <button
              key={k}
              onClick={() => setAktifKat(k)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                aktifKat === k
                  ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:border-[var(--color-sage)]"
              }`}
            >
              {k}
            </button>
          ))}
          <div className="relative ml-auto min-w-[180px]">
            <MagnifyingGlass size={14} weight="bold" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
            <input
              placeholder="Cari produk..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] py-1.5 pl-8 pr-3 text-xs text-[var(--color-charcoal)] outline-none transition-all duration-200 placeholder:text-[var(--color-muted)] focus:border-[var(--color-sage)]"
            />
          </div>
          <span className="text-xs text-[var(--color-muted)]">{filtered.length} produk</span>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" style={{paddingBottom:48}}>
            {filtered.map((p) => {
              const waMsg = encodeURIComponent(`Halo Inares, saya tertarik dengan *${p.nama_produk}*. Boleh info motif & harga yang ready?`);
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
                    {p.deskripsi && <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">{p.deskripsi}</p>}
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
            <p className="mb-4">Tidak ada produk yang cocok.</p>
            <button
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-bold transition-all duration-200 hover:shadow-sm"
              onClick={() => { setAktifKat("Semua"); setSearch(""); }}
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}

export async function getStaticProps() {
  const semua = getProductList().filter(p => p.aktif !== false);
  const kategoriList = [...new Set(semua.map(p => p.kategori).filter(Boolean))];
  return { props: { produk: semua, kategoriList } };
}

import Layout from "../components/Layout";
import Link from "next/link";
import { WhatsappLogo, ArrowRight } from "@phosphor-icons/react";

const WA = process.env.NEXT_PUBLIC_WA_NUMBER || "6285643383884";

export default function CaraOrderPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="pt-10 pb-2">
          <h1 className="text-[clamp(26px,4vw,36px)] font-bold tracking-tight">Cara Order</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">Simpel, cepat, dan dibantu admin sampai pesanan sampai di tanganmu.</p>
        </div>

        {/* Steps */}
        <section className="py-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n:"1", title:"Pilih Produk & Ukuran", desc:"Browse katalog dan pilih sprei, bedcover, atau paket sesuai ukuran kasurmu." },
              { n:"2", title:"Klik Tombol WA",       desc:"Tombol WhatsApp sudah otomatis terisi nama produk yang kamu pilih." },
              { n:"3", title:"Admin Kirim Motif",    desc:"Admin akan membalas dengan foto pilihan motif terbaru yang ready stok." },
              { n:"4", title:"Pesanan Dikirim",      desc:"Setelah konfirmasi motif dan pembayaran, pesanan langsung diproses." },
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

          <div className="mt-8 text-center">
            <a
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-wa)] px-6 py-3 text-sm font-bold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              href={`https://wa.me/${WA}?text=Halo%20Inares%2C%20saya%20mau%20order.%20Mohon%20info%20motif%20yang%20ready.`}
              target="_blank"
              rel="noopener"
            >
              <WhatsappLogo size={16} weight="fill" />
              Mulai Order Sekarang
            </a>
          </div>
        </section>

        {/* Size Guide */}
        <section className="py-12">
          <h2 className="mb-5 text-[clamp(20px,3vw,24px)] font-bold tracking-tight">Panduan Ukuran Kasur</h2>
          <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[var(--color-bg2)]">
                  {["Ukuran Sprei","Jenis Kasur","Cocok untuk"].map(h => (
                    <th key={h} className="border-b border-[var(--color-border)] px-4 py-3 text-left text-[11px] font-bold uppercase tracking-[0.4px] text-[var(--color-muted)]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["90 x 200 cm",  "Single",  "Kasur anak / kamar kos"],
                  ["120 x 200 cm", "Single+", "Kasur anak besar / dewasa satu orang"],
                  ["160 x 200 cm", "Double",  "Pasangan / kamar utama"],
                  ["180 x 200 cm", "Queen",   "Kamar utama yang lebih luas"],
                  ["200 x 200 cm", "King",    "Kasur ekstra besar"],
                ].map(([uk, jn, co]) => (
                  <tr key={uk} className="border-b border-[var(--color-border)] last:border-b-0">
                    <td className="px-4 py-3 text-sm font-bold">{uk}</td>
                    <td className="px-4 py-3 text-sm">{jn}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-muted)]">{co}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[var(--color-muted)]">
            Tidak yakin ukurannya? Foto label kasurmu dan kirim ke WhatsApp - admin siap bantu.
          </p>
        </section>

        <div className="pb-12 text-center">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-sage)] px-5 py-3 text-sm font-bold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Lihat Katalog Produk
            <ArrowRight size={16} weight="bold" />
          </Link>
        </div>
      </div>
    </Layout>
  );
}

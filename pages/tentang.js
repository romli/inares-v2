import Layout from "../components/Layout";
import Link from "next/link";
import { WhatsappLogo, ArrowRight, Star, ShieldCheck, Sparkle, ChatCircleDots } from "@phosphor-icons/react";

const WA = process.env.NEXT_PUBLIC_WA_NUMBER || "6285643383884";

export default function TentangPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="pt-10 pb-2">
          <h1 className="text-[clamp(26px,4vw,36px)] font-bold tracking-tight">Tentang Inares</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">Homebedding yang dibuat untuk membuat kamar terasa lebih hangat.</p>
        </div>

        <section className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center py-12">
          <div>
            <h2 className="text-[clamp(24px,3vw,30px)] font-bold leading-[1.2] tracking-tight">
              Kenyamanan di Setiap Sudut Kamarmu
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
              <strong>Inares</strong> adalah brand homebedding dari Yogyakarta yang fokus pada sprei, bedcover, serta sarung bantal &amp; guling berkualitas.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Kami percaya kamar yang rapi dan nyaman bisa membuat rumah terasa lebih hangat. Setiap produk Inares dibuat dengan bahan pilihan, jahitan yang rapi, dan pilihan motif yang selalu update.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Dengan sistem order via WhatsApp, kami memastikan setiap pelanggan mendapat bantuan personal dari admin hingga pesanan tiba di tangan Anda.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { num:"5.0", label:"Rating Tokopedia", icon: Star },
                { num:"269+", label:"Produk Terjual", icon: ShieldCheck },
                { num:"73+", label:"Ulasan Positif", icon: ChatCircleDots },
                { num:"Jogja", label:"Berbasis Di", icon: MapPin },
              ].map(s => (
                <div key={s.label} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg2)] p-4 text-center">
                  <div className="flex items-center justify-center gap-1 text-xl font-bold text-[var(--color-sage)] md:text-[26px]">
                    <s.icon size={20} weight="fill" />
                    {s.num}
                  </div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--color-muted)]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Value props */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">
            {[
              { icon: Sparkle, title:"Bahan Nyaman", desc:"Lembut, adem, cocok untuk pemakaian harian." },
              { icon: ShieldCheck, title:"Jahitan Rapi & Kuat", desc:"Lebih awet dan terlihat premium di kamar Anda." },
              { icon: Sparkle, title:"Motif Selalu Update", desc:"Dari minimalis modern hingga floral klasik." },
              { icon: ChatCircleDots, title:"Pelayanan Personal", desc:"Admin siap bantu pilih motif & konfirmasi ukuran." },
            ].map((v) => (
              <div key={v.title} className="flex gap-4 border-b border-[var(--color-border)] py-4 last:border-b-0">
                <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-sage-light)] text-[var(--color-sage)]">
                  <v.icon size={20} weight="fill" />
                </div>
                <div>
                  <div className="text-sm font-bold">{v.title}</div>
                  <div className="text-xs leading-relaxed text-[var(--color-muted)]">{v.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap justify-center gap-3 py-8 pb-12">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-sage)] px-5 py-3 text-sm font-bold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Lihat Katalog
            <ArrowRight size={16} weight="bold" />
          </Link>
          <a
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-wa)] px-5 py-3 text-sm font-bold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            href={`https://wa.me/${WA}?text=Halo%20Inares%2C%20saya%20mau%20tanya%20produk.`}
            target="_blank"
            rel="noopener"
          >
            <WhatsappLogo size={16} weight="fill" />
            Chat WhatsApp
          </a>
        </div>
      </div>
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
      width={props.size || 20}
      height={props.size || 20}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

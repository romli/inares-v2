import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { WhatsappLogo, Sun, Moon, List, X, CaretRight } from "@phosphor-icons/react";

const WA = process.env.NEXT_PUBLIC_WA_NUMBER || "6285643383884";
const IG = process.env.NEXT_PUBLIC_IG_URL || "https://www.instagram.com/inaresofficial";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/katalog", label: "Katalog" },
  { href: "/blog", label: "Blog" },
  { href: "/cara-order", label: "Cara Order" },
  { href: "/tentang", label: "Tentang" },
];

export default function Layout({ children }) {
  const router = useRouter();
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  function isActive(href) {
    if (href === "/") return router.pathname === "/";
    return router.pathname.startsWith(href);
  }

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("inares-theme");
    const preferDark = window.matchMedia("(prefers-color-scheme:dark)").matches;
    const isDark = saved ? saved === "dark" : preferDark;
    setDark(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("inares-theme", next ? "dark" : "light");
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      {/* NAV */}
      <nav className="sticky top-0 z-[100] h-[var(--nav-h)] border-b border-[var(--color-border)] bg-[var(--color-offwhite)]/90 backdrop-blur-[16px] transition-colors duration-300">
        <div className="mx-auto flex h-full max-w-[1140px] items-center gap-3 px-6">
          <Link href="/" className="flex-shrink-0 text-lg font-bold tracking-tight text-[var(--color-sage)]">
            <img src="/logo.svg" alt="Inares" className="block h-8 w-auto text-[var(--color-sage)]" />
          </Link>

          {/* Hamburger mobile */}
          <button
            className="ml-3 flex size-[30px] flex-shrink-0 flex-col items-center justify-center gap-[5px] border-none bg-transparent md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? (
              <X size={22} weight="bold" className="text-[var(--color-charcoal)]" />
            ) : (
              <List size={22} weight="bold" className="text-[var(--color-charcoal)]" />
            )}
          </button>

          {/* Desktop menu */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive(item.href)
                    ? "text-[var(--color-charcoal)] bg-[var(--color-sage-light)]"
                    : "text-[var(--color-muted)] hover:text-[var(--color-charcoal)] hover:bg-[var(--color-bg2)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile overlay */}
          {menuOpen && (
            <div
              className="fixed left-0 top-[var(--nav-h)] z-90 h-[calc(100dvh-var(--nav-h))] w-full bg-black/40 md:hidden"
              onClick={closeMenu}
            />
          )}

          {/* Mobile menu panel */}
          <div
            className={`fixed left-0 top-[var(--nav-h)] z-[99] flex h-[calc(100dvh-var(--nav-h))] w-4/5 flex-col gap-1 border-r border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-transform duration-300 md:hidden ${
              menuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`rounded-lg px-4 py-3 text-base font-semibold transition-colors ${
                  isActive(item.href)
                    ? "text-[var(--color-sage)] bg-[var(--color-sage-light)]"
                    : "text-[var(--color-muted)] hover:text-[var(--color-charcoal)] hover:bg-[var(--color-bg2)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            {mounted && (
              <button
                className="flex size-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-charcoal)] transition-all duration-200 hover:rotate-[15deg]"
                onClick={toggleTheme}
                title="Ganti tema"
              >
                {dark ? <Sun size={16} weight="bold" /> : <Moon size={16} weight="bold" />}
              </button>
            )}
            <a
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-wa)] px-4 py-2 text-xs font-bold text-white no-underline transition-all duration-200 hover:-translate-y-px hover:shadow-[0_4px_14px_rgba(37,211,102,0.35)]"
              href={`https://wa.me/${WA}?text=Halo%20Inares%2C%20saya%20mau%20tanya%20produk.`}
              target="_blank"
              rel="noopener"
            >
              <WhatsappLogo size={14} weight="fill" />
              WhatsApp
            </a>
          </div>
        </div>
      </nav>

      {/* KONTEN */}
      <main>{children}</main>

      {/* FOOTER */}
      <footer className="mt-[60px] border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-10">
        <div className="mx-auto max-w-[1140px]">
          <div className="mb-7 grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <div className="mb-2 text-lg font-bold tracking-tight text-[var(--color-sage)]">
                <img src="/logo.svg" alt="Inares" className="block h-8 w-auto text-[var(--color-sage)]" />
              </div>
              <p className="max-w-[240px] text-xs leading-relaxed text-[var(--color-muted)]">
                Homebedding nyaman untuk keluarga. Bahan lembut, jahitan rapi, motif selalu update.
              </p>
            </div>
            <div>
              <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.6px] text-[var(--color-muted)]">
                Menu
              </h4>
              <ul className="flex list-none flex-col gap-2">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--color-charcoal)] no-underline transition-colors duration-200 hover:text-[var(--color-sage)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.6px] text-[var(--color-muted)]">
                Kontak
              </h4>
              <ul className="flex list-none flex-col gap-2">
                <li>
                  <a
                    href={`https://wa.me/${WA}`}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--color-charcoal)] no-underline transition-colors duration-200 hover:text-[var(--color-sage)]"
                  >
                    <WhatsappLogo size={14} weight="fill" className="text-[var(--color-wa)]" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={IG}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--color-charcoal)] no-underline transition-colors duration-200 hover:text-[var(--color-sage)]"
                  >
                    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238a8a86' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='2' y='2' width='20' height='20' rx='5'/%3E%3Cpath d='M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z'/%3E%3Cline x1='17.5' y1='6.5' x2='17.51' y2='6.5'/%3E%3C/svg%3E" alt="" className="size-3.5" />
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://shopee.co.id/inaresofficial"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--color-charcoal)] no-underline transition-colors duration-200 hover:text-[var(--color-sage)]"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5 text-[var(--color-muted)]"><path d="M4 7h16l-1.5 12H5.5L4 7z"/><circle cx="9" cy="18" r="1.5" fill="currentColor"/><circle cx="15" cy="18" r="1.5" fill="currentColor"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/></svg>
                    Shopee
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.tokopedia.com/inaresofficial"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--color-charcoal)] no-underline transition-colors duration-200 hover:text-[var(--color-sage)]"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5 text-[var(--color-muted)]"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>
                    Tokopedia
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-3 border-t border-[var(--color-border)] pt-5">
            <p className="text-xs text-[var(--color-muted)]">&copy; {new Date().getFullYear()} Inares. All rights reserved.</p>
            <p className="text-xs text-[var(--color-muted)]">Made with love in Yogyakarta</p>
          </div>
        </div>
      </footer>

      {/* WA FLOAT */}
      <a
        className="fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2 rounded-full bg-[var(--color-wa)] px-4 py-3 text-sm font-bold text-white no-underline shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-200 hover:-translate-y-1"
        href={`https://wa.me/${WA}?text=Halo%20Inares%2C%20saya%20mau%20tanya%20produk.`}
        target="_blank"
        rel="noopener"
      >
        <WhatsappLogo size={18} weight="fill" />
        WhatsApp
      </a>
    </>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TICKERS } from "@/lib/data";
import ThemeToggle from "@/components/ui/ThemeToggle";

const TABS = [
  { href: "/", label: "OVERVIEW" },
  { href: "/transactions", label: "TRANSACTIONS" },
  { href: "/accounts", label: "ACCOUNTS" },
  { href: "/reports", label: "REPORTS" },
];

export default function TopNav() {
  const path = usePathname();
  return (
    <div style={{ background: "var(--panel)", borderBottom: "1px solid var(--border)" }}>
      <div className="flex items-center justify-between px-4 py-2 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs text-white"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--cyan))" }}>F</div>
            <span className="font-bold text-sm tracking-widest" style={{ color: "var(--accent)", fontFamily: "IBM Plex Sans" }}>FINADMIN</span>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>PRO v2.4</span>
          </div>
          <span style={{ color: "var(--border2)" }}>|</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--green)", boxShadow: "0 0 4px var(--green)" }} />
            <span className="text-xs" style={{ color: "var(--green)" }}>LIVE</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="flex items-center gap-3 text-xs" style={{ color: "var(--text-dim)" }}>
            <span>USER: <span style={{ color: "var(--accent)" }}>VERSHA.P</span></span>
            <span style={{ color: "var(--border2)" }}>|</span>
            <span style={{ color: "var(--cyan)" }}>{new Date().toLocaleDateString("en-IN")}</span>
            <span style={{ color: "var(--border2)" }}>|</span>
            <Link href="/" style={{ color: "var(--text-dim)" }}>LOGOUT</Link>
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-b py-1.5" style={{ borderColor: "var(--border)" }}>
        <div className="ticker-tape">
          {[...TICKERS, ...TICKERS].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-2 mx-6 text-xs">
              <span className="font-bold" style={{ color: "var(--accent)" }}>{t.sym}</span>
              <span style={{ color: "var(--text)" }}>₹{t.price.toFixed(2)}</span>
              <span style={{ color: t.change >= 0 ? "var(--green)" : "var(--red)" }}>
                {t.change >= 0 ? "▲" : "▼"} {Math.abs(t.pct).toFixed(2)}%
              </span>
              <span style={{ color: "var(--border2)" }}>·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center px-2">
        {TABS.map(t => (
          <Link key={t.href} href={t.href} className={`nav-tab ${path === t.href ? "active" : ""}`}>
            {t.label}
          </Link>
        ))}
        <div className="ml-auto flex items-center gap-3 pr-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{ border: "1px solid var(--border2)", background: "var(--panel2)" }}>
            <span style={{ color: "var(--text-muted)", fontSize: 12 }}>🔍</span>
            <input placeholder="Search transactions, accounts..." className="bg-transparent outline-none text-xs w-44"
              style={{ color: "var(--text)", fontFamily: "IBM Plex Mono" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

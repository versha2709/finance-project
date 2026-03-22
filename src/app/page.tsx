"use client";
import TopNav from "@/components/layout/TopNav";
import { TRANSACTIONS, ACCOUNTS, ALERTS, INTRADAY, WEEKLY, MONTHLY, TICKERS } from "@/lib/data";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";

const TT = ({ contentStyle, ...rest }: any) => (
  <Tooltip contentStyle={{ background: "#111", border: "1px solid #333", borderRadius: 4, fontSize: 11, fontFamily: "IBM Plex Mono", color: "#e8e8e8", ...contentStyle }} {...rest} />
);

export default function DashboardPage() {
  const totalBal = ACCOUNTS.reduce((s, a) => s + a.balance, 0);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--text)" }}>
      <TopNav />

      <div className="p-3 space-y-3 fade-in">

        {/* Row 1: KPI strip */}
        <div className="grid grid-cols-6 gap-2">
          {[
            { label: "TOTAL BALANCE", value: `₹${(totalBal/100000).toFixed(2)}L`, sub: "+4.2% MTD", up: true },
            { label: "TODAY VOLUME", value: "₹2.34CR", sub: "+18% vs yesterday", up: true },
            { label: "TRANSACTIONS", value: "1,482", sub: "today", up: true },
            { label: "FAILED TXNs", value: "23", sub: "-8% vs yesterday", up: true },
            { label: "OPEN ALERTS", value: ALERTS.length.toString(), sub: `${ALERTS.filter(a=>a.level==="HIGH").length} HIGH`, up: false },
            { label: "SYSTEM STATUS", value: "ONLINE", sub: "All systems OK", up: true },
          ].map((k, i) => (
            <div key={i} className="stat-box">
              <div className="term-label mb-1">{k.label}</div>
              <div className="text-base font-bold" style={{ color: i === 5 ? "var(--green)" : i === 4 ? "var(--red)" : "var(--accent)" }}>
                {k.value}
              </div>
              <div className="text-[10px]" style={{ color: k.up ? "var(--green)" : "var(--red)" }}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Row 2: Chart panels */}
        <div className="grid grid-cols-3 gap-2">
          {/* Intraday chart */}
          <div className="panel" style={{ gridColumn: "span 2" }}>
            <div className="term-header">INTRADAY VOLUME (₹K) — 20 MAR 2026</div>
            <div className="p-3">
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={INTRADAY}>
                  <defs>
                    <linearGradient id="vg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff6600" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#ff6600" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="2 2" stroke="#1a1a1a" />
                  <XAxis dataKey="t" tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false}
                    tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
                  <TT formatter={(v: number) => [`₹${v.toLocaleString()}`, "Volume"]} />
                  <Area type="monotone" dataKey="v" stroke="#ff6600" strokeWidth={1.5} fill="url(#vg)" name="Volume" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Ticker panel */}
          <div className="panel">
            <div className="term-header">MARKET WATCH</div>
            <div>
              {TICKERS.map((t, i) => (
                <div key={i} className="ticker-row">
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs" style={{ color: "var(--accent)" }}>{t.sym}</div>
                    <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>{t.name}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold" style={{ color: "var(--text)" }}>₹{t.price.toFixed(2)}</div>
                    <div className="text-[10px]" style={{ color: t.change >= 0 ? "var(--green)" : "var(--red)" }}>
                      {t.change >= 0 ? "▲" : "▼"} {Math.abs(t.pct).toFixed(2)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 3: Transactions + Alerts + Weekly */}
        <div className="grid grid-cols-3 gap-2">
          {/* Recent transactions */}
          <div className="panel" style={{ gridColumn: "span 2" }}>
            <div className="flex items-center justify-between">
              <div className="term-header flex-1">RECENT TRANSACTIONS</div>
              <a href="/transactions" className="px-3 py-1 text-[10px] tracking-widest"
                style={{ background: "var(--accent-dim)", color: "var(--accent)", borderLeft: "1px solid var(--border)" }}>
                VIEW ALL →
              </a>
            </div>
            <div className="overflow-x-auto">
              <table className="dense-table">
                <thead>
                  <tr>
                    {["TXN-ID","USER","TYPE","AMOUNT","CATEGORY","METHOD","STATUS","RISK"].map(h => <th key={h}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {TRANSACTIONS.slice(0, 7).map((t, i) => (
                    <tr key={i}>
                      <td className="font-mono text-[11px]" style={{ color: "var(--accent)" }}>{t.id}</td>
                      <td>{t.user}</td>
                      <td>
                        <span style={{ color: t.type === "CR" ? "var(--green)" : t.type === "DR" ? "var(--red)" : "var(--cyan)", fontWeight: 600 }}>
                          {t.type}
                        </span>
                      </td>
                      <td className="font-bold" style={{ color: t.type === "CR" ? "var(--green)" : t.type === "DR" ? "var(--red)" : "var(--cyan)" }}>
                        ₹{t.amount.toLocaleString("en-IN")}
                      </td>
                      <td style={{ color: "var(--text-dim)" }}>{t.category}</td>
                      <td style={{ color: "var(--text-dim)" }}>{t.method}</td>
                      <td>
                        <span className="alert-badge" style={{
                          color: t.status === "OK" ? "var(--green)" : t.status === "FAIL" ? "var(--red)" : "var(--yellow)",
                          background: t.status === "OK" ? "var(--green-dim)" : t.status === "FAIL" ? "var(--red-dim)" : "var(--yellow-dim)",
                        }}>{t.status}</span>
                      </td>
                      <td>
                        <span className="alert-badge" style={{
                          color: t.risk === "HIGH" ? "var(--red)" : t.risk === "MED" ? "var(--yellow)" : "var(--green)",
                          background: t.risk === "HIGH" ? "var(--red-dim)" : t.risk === "MED" ? "var(--yellow-dim)" : "var(--green-dim)",
                        }}>{t.risk}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right column: alerts + weekly */}
          <div className="space-y-2">
            <div className="panel">
              <div className="term-header">⚠ RISK ALERTS</div>
              <div>
                {ALERTS.map((a, i) => (
                  <div key={i} className="px-3 py-2 border-b flex gap-3" style={{ borderColor: "var(--border)" }}>
                    <span className="alert-badge shrink-0 self-start mt-0.5" style={{
                      color: a.level === "HIGH" ? "var(--red)" : "var(--yellow)",
                      background: a.level === "HIGH" ? "var(--red-dim)" : "var(--yellow-dim)",
                    }}>{a.level}</span>
                    <div className="min-w-0">
                      <div className="text-[11px]" style={{ color: "var(--text)" }}>{a.msg}</div>
                      <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>{a.code} · {a.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="term-header">WEEKLY TXN COUNT</div>
              <div className="p-3">
                <ResponsiveContainer width="100%" height={90}>
                  <BarChart data={WEEKLY}>
                    <XAxis dataKey="d" tick={{ fill: "#444", fontSize: 9, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                    <TT />
                    <Bar dataKey="txns" fill="#ff6600" radius={[2,2,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Row 4: Accounts strip + Monthly P&L */}
        <div className="grid grid-cols-3 gap-2">
          <div className="panel" style={{ gridColumn: "span 2" }}>
            <div className="term-header">MONTHLY P&L (₹K)</div>
            <div className="p-3">
              <ResponsiveContainer width="100%" height={120}>
                <BarChart data={MONTHLY} barGap={2}>
                  <CartesianGrid strokeDasharray="2 2" stroke="#1a1a1a" vertical={false} />
                  <XAxis dataKey="m" tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <TT formatter={(v: number, name: string) => [`₹${v}K`, name === "inc" ? "Income" : "Expenses"]} />
                  <Bar dataKey="inc" fill="var(--green)" radius={[2,2,0,0]} name="Income" />
                  <Bar dataKey="exp" fill="var(--red)" radius={[2,2,0,0]} name="Expenses" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="panel">
            <div className="term-header">ACCOUNT SUMMARY</div>
            <div>
              {ACCOUNTS.map((a, i) => (
                <div key={i} className="px-3 py-2.5 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-1.5 py-0.5" style={{ background: "var(--accent-dim)", color: "var(--accent)" }}>{a.type}</span>
                      <span className="text-xs font-bold" style={{ color: "var(--text)" }}>{a.number}</span>
                    </div>
                    <div className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{a.bank}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold" style={{ color: "var(--text)" }}>₹{(a.balance/100000).toFixed(1)}L</div>
                    <div className="text-[10px]" style={{ color: a.change >= 0 ? "var(--green)" : "var(--red)" }}>
                      {a.change >= 0 ? "▲" : "▼"} {Math.abs(a.change)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer bar */}
        <div className="flex items-center justify-between px-3 py-2 text-[10px]"
          style={{ borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}>
          <span>FINADMIN TERMINAL © 2026 — FOR DEMO PURPOSES ONLY</span>
          <span>DATA REFRESHED: <span style={{ color: "var(--green)" }}>LIVE</span> <span className="blink">█</span></span>
        </div>
      </div>
    </div>
  );
}

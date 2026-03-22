"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import { ACCOUNTS, INTRADAY, TRANSACTIONS } from "@/lib/data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function AccountsPage() {
  const [active, setActive] = useState(ACCOUNTS[0]);

  const acctTxns = TRANSACTIONS.slice(0, 5);
  const total = ACCOUNTS.reduce((s, a) => s + a.balance, 0);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <TopNav />
      <div className="p-3 space-y-3 fade-in">

        {/* Account selector row */}
        <div className="grid grid-cols-4 gap-2">
          {ACCOUNTS.map((a, i) => (
            <button key={i} onClick={() => setActive(a)}
              className="stat-box text-left transition-all"
              style={{
                borderColor: active.id === a.id ? "var(--accent)" : "var(--border)",
                background: active.id === a.id ? "var(--accent-dim)" : "var(--panel)",
              }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] px-1.5 py-0.5 font-bold"
                  style={{ background: "var(--accent-dim)", color: "var(--accent)" }}>{a.type}</span>
                <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{a.number}</span>
              </div>
              <div className="text-base font-bold" style={{ color: active.id === a.id ? "var(--accent)" : "var(--text)" }}>
                ₹{(a.balance / 100000).toFixed(2)}L
              </div>
              <div className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{a.name}</div>
              <div className="text-[10px] mt-1" style={{ color: a.change >= 0 ? "var(--green)" : "var(--red)" }}>
                {a.change >= 0 ? "▲" : "▼"} {Math.abs(a.change)}% MTD · {a.bank}
              </div>
            </button>
          ))}
        </div>

        {/* Total balance bar */}
        <div className="panel px-4 py-2 flex items-center justify-between">
          <div>
            <span className="term-label mr-3">TOTAL PORTFOLIO VALUE</span>
            <span className="text-lg font-bold" style={{ color: "var(--accent)" }}>
              ₹{(total / 100000).toFixed(2)}L
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs" style={{ color: "var(--text-dim)" }}>
            <span>ACCOUNTS: <span style={{ color: "var(--text)" }}>{ACCOUNTS.length}</span></span>
            <span>ACTIVE: <span style={{ color: "var(--green)" }}>4</span></span>
            <span>LAST UPDATE: <span style={{ color: "var(--cyan)" }}>15:30 IST</span></span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {/* Chart for active account */}
          <div className="panel" style={{ gridColumn: "span 2" }}>
            <div className="flex items-center justify-between">
              <div className="term-header flex-1">
                {active.name.toUpperCase()} — {active.number} — ACTIVITY CHART
              </div>
              <span className="px-3 py-1 text-[10px]" style={{
                background: active.change >= 0 ? "var(--green-dim)" : "var(--red-dim)",
                color: active.change >= 0 ? "var(--green)" : "var(--red)",
                borderLeft: "1px solid var(--border)"
              }}>
                {active.change >= 0 ? "▲" : "▼"} {Math.abs(active.change)}% MTD
              </span>
            </div>
            <div className="p-3">
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={INTRADAY}>
                  <defs>
                    <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={active.change >= 0 ? "#00cc44" : "#ff3333"} stopOpacity={0.2} />
                      <stop offset="95%" stopColor={active.change >= 0 ? "#00cc44" : "#ff3333"} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="2 2" stroke="#1a1a1a" />
                  <XAxis dataKey="t" tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "#111", border: "1px solid #333", borderRadius: 4, fontSize: 11, fontFamily: "IBM Plex Mono", color: "#e8e8e8" }} />
                  <Area type="monotone" dataKey="v" stroke={active.change >= 0 ? "var(--green)" : "var(--red)"}
                    strokeWidth={1.5} fill="url(#ag)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            {/* Account details grid */}
            <div className="grid grid-cols-4 border-t" style={{ borderColor: "var(--border)" }}>
              {[
                ["ACCOUNT", active.name], ["NUMBER", active.number],
                ["BANK", active.bank], ["BALANCE", `₹${active.balance.toLocaleString("en-IN")}`],
              ].map(([k, v]) => (
                <div key={k} className="px-3 py-2 border-r" style={{ borderColor: "var(--border)" }}>
                  <div className="term-label">{k}</div>
                  <div className="text-xs font-bold mt-0.5" style={{ color: k === "BALANCE" ? "var(--accent)" : "var(--text)" }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent transactions for account */}
          <div className="panel">
            <div className="term-header">RECENT TRANSACTIONS</div>
            <div>
              {acctTxns.map((t, i) => (
                <div key={i} className="px-3 py-2.5 border-b flex gap-3 items-start" style={{ borderColor: "var(--border)" }}>
                  <span className="text-sm font-bold shrink-0" style={{
                    color: t.type === "CR" ? "var(--green)" : t.type === "DR" ? "var(--red)" : "var(--cyan)"
                  }}>
                    {t.type === "CR" ? "↓" : t.type === "DR" ? "↑" : "⇄"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs truncate" style={{ color: "var(--text)" }}>{t.user}</div>
                    <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>{t.category} · {t.method}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-bold" style={{ color: t.type === "CR" ? "var(--green)" : t.type === "DR" ? "var(--red)" : "var(--cyan)" }}>
                      ₹{(t.amount/1000).toFixed(1)}K
                    </div>
                    <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>{t.date.split(" ")[0]}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 space-y-2">
              <button className="w-full py-1.5 text-[10px] tracking-widest font-bold"
                style={{ background: "var(--accent-dim)", color: "var(--accent)", border: "1px solid var(--accent)" }}>
                ▶ INITIATE TRANSFER
              </button>
              <button className="w-full py-1.5 text-[10px] tracking-widest"
                style={{ background: "var(--panel2)", color: "var(--text-dim)", border: "1px solid var(--border2)" }}>
                ▶ DOWNLOAD STATEMENT
              </button>
            </div>
          </div>
        </div>

        {/* All accounts table */}
        <div className="panel">
          <div className="term-header">ALL ACCOUNTS — CONSOLIDATED VIEW</div>
          <table className="dense-table">
            <thead>
              <tr>
                {["ACCOUNT NAME","ID","NUMBER","TYPE","BANK","BALANCE","MTD CHANGE","STATUS"].map(h=><th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {ACCOUNTS.map((a, i) => (
                <tr key={i} onClick={() => setActive(a)} className="cursor-pointer"
                  style={{ background: active.id === a.id ? "var(--accent-dim)" : "transparent" }}>
                  <td style={{ color: "var(--text)" }}>{a.name}</td>
                  <td className="font-mono" style={{ color: "var(--accent)" }}>{a.id}</td>
                  <td style={{ color: "var(--text-dim)" }}>{a.number}</td>
                  <td><span className="alert-badge" style={{ color: "var(--accent)", background: "var(--accent-dim)" }}>{a.type}</span></td>
                  <td style={{ color: "var(--text-dim)" }}>{a.bank}</td>
                  <td className="font-bold" style={{ color: "var(--text)" }}>₹{a.balance.toLocaleString("en-IN")}</td>
                  <td style={{ color: a.change >= 0 ? "var(--green)" : "var(--red)" }}>
                    {a.change >= 0 ? "▲" : "▼"} {Math.abs(a.change)}%
                  </td>
                  <td><span className="alert-badge" style={{ color: "var(--green)", background: "var(--green-dim)" }}>ACTIVE</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

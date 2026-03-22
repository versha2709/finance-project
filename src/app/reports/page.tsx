"use client";
import TopNav from "@/components/layout/TopNav";
import { MONTHLY, WEEKLY, ALERTS, TRANSACTIONS } from "@/lib/data";
import {
  BarChart, Bar, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell
} from "recharts";

const TT = (props: any) => (
  <Tooltip contentStyle={{ background:"#111",border:"1px solid #333",borderRadius:4,fontSize:11,fontFamily:"IBM Plex Mono",color:"#e8e8e8" }} {...props} />
);

const PROFIT = MONTHLY.map(d => ({ ...d, profit: d.inc - d.exp, margin: Math.round(((d.inc - d.exp) / d.inc) * 100) }));

export default function ReportsPage() {
  const successRate = Math.round((TRANSACTIONS.filter(t => t.status === "OK").length / TRANSACTIONS.length) * 100);
  const highRisk = TRANSACTIONS.filter(t => t.risk === "HIGH").length;

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <TopNav />
      <div className="p-3 space-y-3 fade-in">

        {/* Report header */}
        <div className="panel px-4 py-3 flex items-center justify-between">
          <div>
            <div className="text-sm font-bold" style={{ color: "var(--accent)" }}>FINANCIAL PERFORMANCE REPORT</div>
            <div className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>
              PERIOD: OCT 2025 – MAR 2026 · GENERATED: {new Date().toLocaleDateString("en-IN")} · STATUS: FINAL
            </div>
          </div>
          <button className="px-4 py-1.5 text-[10px] tracking-widest font-bold"
            style={{ background: "var(--accent)", color: "#fff" }}>
            ▶ EXPORT PDF
          </button>
        </div>

        {/* KPI strip */}
        <div className="grid grid-cols-6 gap-2">
          {[
            ["TOTAL REVENUE", "₹29.7L", "var(--accent)"],
            ["TOTAL EXPENSES", "₹21.0L", "var(--red)"],
            ["NET PROFIT", "₹8.7L", "var(--green)"],
            ["AVG MARGIN", "29.5%", "var(--cyan)"],
            ["TXN SUCCESS", `${successRate}%`, "var(--green)"],
            ["HIGH RISK TXNs", highRisk.toString(), "var(--red)"],
          ].map(([l, v, c], i) => (
            <div key={i} className="stat-box">
              <div className="term-label mb-1">{l}</div>
              <div className="text-base font-bold" style={{ color: c }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Main charts */}
        <div className="grid grid-cols-2 gap-2">
          {/* P&L bar chart */}
          <div className="panel">
            <div className="term-header">P&L MONTHLY BREAKDOWN (₹K)</div>
            <div className="p-3">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={PROFIT} barGap={2}>
                  <CartesianGrid strokeDasharray="2 2" stroke="#1a1a1a" vertical={false} />
                  <XAxis dataKey="m" tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <TT formatter={(v: number, name: string) => [`₹${v}K`, name === "inc" ? "Income" : name === "exp" ? "Expenses" : "Profit"]} />
                  <Legend iconType="square" iconSize={8}
                    formatter={(v) => <span style={{ color: "var(--text-dim)", fontSize: 10 }}>{v === "inc" ? "INCOME" : v === "exp" ? "EXPENSES" : "PROFIT"}</span>} />
                  <Bar dataKey="inc" fill="rgba(0,204,68,0.7)" radius={[2,2,0,0]} name="inc" />
                  <Bar dataKey="exp" fill="rgba(255,51,51,0.7)" radius={[2,2,0,0]} name="exp" />
                  <Bar dataKey="profit" fill="var(--accent)" radius={[2,2,0,0]} name="profit" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Profit margin area */}
          <div className="panel">
            <div className="term-header">PROFIT MARGIN TREND (%)</div>
            <div className="p-3">
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={PROFIT}>
                  <defs>
                    <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff6600" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ff6600" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="2 2" stroke="#1a1a1a" />
                  <XAxis dataKey="m" tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[20, 40]} tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false}
                    tickFormatter={v => `${v}%`} />
                  <TT formatter={(v: number) => [`${v}%`, "Margin"]} />
                  <Area type="monotone" dataKey="margin" stroke="var(--accent)" strokeWidth={2} fill="url(#mg)" dot={{ r: 3, fill: "#ff6600" }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Weekly + Risk table */}
        <div className="grid grid-cols-3 gap-2">
          <div className="panel">
            <div className="term-header">WEEKLY VOLUME (₹K)</div>
            <div className="p-3">
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={WEEKLY}>
                  <CartesianGrid strokeDasharray="2 2" stroke="#1a1a1a" />
                  <XAxis dataKey="d" tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#444", fontSize: 10, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} />
                  <TT />
                  <Bar dataKey="vol" name="Volume (₹K)" radius={[2,2,0,0]}>
                    {WEEKLY.map((_, i) => <Cell key={i} fill={i === 4 ? "var(--accent)" : "var(--accent-dim)"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Profit details table */}
          <div className="panel" style={{ gridColumn: "span 2" }}>
            <div className="term-header">MONTHLY P&L DETAIL TABLE</div>
            <table className="dense-table">
              <thead>
                <tr>
                  {["MONTH","INCOME","EXPENSES","PROFIT","MARGIN","vs PREV"].map(h => <th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {PROFIT.map((d, i) => {
                  const prev = PROFIT[i - 1];
                  const diff = prev ? d.profit - prev.profit : 0;
                  return (
                    <tr key={i}>
                      <td className="font-bold" style={{ color: "var(--accent)" }}>{d.m}</td>
                      <td style={{ color: "var(--green)" }}>₹{d.inc}K</td>
                      <td style={{ color: "var(--red)" }}>₹{d.exp}K</td>
                      <td className="font-bold" style={{ color: "var(--text)" }}>₹{d.profit}K</td>
                      <td style={{ color: "var(--cyan)" }}>{d.margin}%</td>
                      <td style={{ color: diff >= 0 ? "var(--green)" : "var(--red)" }}>
                        {i === 0 ? "—" : `${diff >= 0 ? "▲" : "▼"} ₹${Math.abs(diff)}K`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel px-4 py-2 flex items-center justify-between text-[10px]"
          style={{ color: "var(--text-muted)" }}>
          <span>FINADMIN TERMINAL — CONFIDENTIAL FINANCIAL REPORT</span>
          <span>AUTO-GENERATED · DO NOT DISTRIBUTE</span>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import TopNav from "@/components/layout/TopNav";
import { TRANSACTIONS } from "@/lib/data";

// reuse STATUS_META inline
const S: Record<string, { c: string; bg: string }> = {
  OK: { c: "var(--green)", bg: "var(--green-dim)" },
  FAIL: { c: "var(--red)", bg: "var(--red-dim)" },
  PEND: { c: "var(--yellow)", bg: "var(--yellow-dim)" },
  CR: { c: "var(--green)", bg: "var(--green-dim)" },
  DR: { c: "var(--red)", bg: "var(--red-dim)" },
  TR: { c: "var(--cyan)", bg: "var(--cyan-dim)" },
  LOW: { c: "var(--green)", bg: "var(--green-dim)" },
  MED: { c: "var(--yellow)", bg: "var(--yellow-dim)" },
  HIGH: { c: "var(--red)", bg: "var(--red-dim)" },
};

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [typeF, setTypeF] = useState("ALL");
  const [statusF, setStatusF] = useState("ALL");
  const [riskF, setRiskF] = useState("ALL");
  const [selected, setSelected] = useState(TRANSACTIONS[0]);

  const filtered = TRANSACTIONS.filter(
    (t) =>
      (typeF === "ALL" || t.type === typeF) &&
      (statusF === "ALL" || t.status === statusF) &&
      (riskF === "ALL" || t.risk === riskF) &&
      (t.user.toLowerCase().includes(search.toLowerCase()) ||
        t.id.includes(search.toUpperCase())),
  );

  const FilterBtn = ({
    val,
    active,
    set,
  }: {
    val: string;
    active: string;
    set: (v: string) => void;
  }) => (
    <button
      onClick={() => set(val === active ? "ALL" : val)}
      className="px-3 py-1 text-[10px] tracking-widest transition-all"
      style={{
        background: active === val ? "var(--accent)" : "var(--panel2)",
        color: active === val ? "#000" : "var(--text-dim)",
        border: "1px solid var(--border2)",
        fontFamily: "IBM Plex Mono",
        fontWeight: active === val ? 700 : 400,
      }}
    >
      {val}
    </button>
  );

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <TopNav />
      <div className="p-3 space-y-3 fade-in">
        {/* Command bar */}
        <div className="panel px-3 py-2 flex flex-wrap items-center gap-4">
          <div
            className="flex items-center gap-2"
            style={{
              borderRight: "1px solid var(--border2)",
              paddingRight: 16,
            }}
          >
            <span className="term-label">CMD&gt;</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="SEARCH ID OR USER..."
              className="bg-transparent outline-none text-xs w-44"
              style={{ color: "var(--accent)", fontFamily: "IBM Plex Mono" }}
            />
            <span className="blink text-xs" style={{ color: "var(--accent)" }}>
              █
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="term-label mr-2">TYPE:</span>
            {["ALL", "CR", "DR", "TR"].map((v) => (
              <FilterBtn key={v} val={v} active={typeF} set={setTypeF} />
            ))}
          </div>
          <div className="flex items-center gap-1">
            <span className="term-label mr-2">STATUS:</span>
            {["ALL", "OK", "PEND", "FAIL"].map((v) => (
              <FilterBtn key={v} val={v} active={statusF} set={setStatusF} />
            ))}
          </div>
          <div className="flex items-center gap-1">
            <span className="term-label mr-2">RISK:</span>
            {["ALL", "LOW", "MED", "HIGH"].map((v) => (
              <FilterBtn key={v} val={v} active={riskF} set={setRiskF} />
            ))}
          </div>
          <div
            className="ml-auto text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            {filtered.length} RECORDS FOUND
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {/* Main table */}
          <div className="panel" style={{ gridColumn: "span 3" }}>
            <div className="term-header flex items-center justify-between">
              <span>TRANSACTION LEDGER</span>
              <span style={{ fontWeight: 400, color: "rgba(0,0,0,0.7)" }}>
                TOTAL: ₹
                {filtered
                  .reduce((s, t) => s + t.amount, 0)
                  .toLocaleString("en-IN")}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="dense-table w-full">
                <thead>
                  <tr>
                    {[
                      "#",
                      "TXN-ID",
                      "USER",
                      "TYPE",
                      "AMOUNT",
                      "CATEGORY",
                      "BANK",
                      "METHOD",
                      "DATE",
                      "STATUS",
                      "RISK",
                    ].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((t, i) => (
                    <tr
                      key={t.id}
                      onClick={() => setSelected(t)}
                      className="cursor-pointer"
                      style={{
                        background:
                          selected.id === t.id
                            ? "var(--accent-dim)"
                            : "transparent",
                        borderLeft:
                          selected.id === t.id
                            ? "2px solid var(--accent)"
                            : "2px solid transparent",
                      }}
                    >
                      <td style={{ color: "var(--text-muted)" }}>{i + 1}</td>
                      <td
                        className="font-mono"
                        style={{ color: "var(--accent)" }}
                      >
                        {t.id}
                      </td>
                      <td style={{ color: "var(--text)" }}>{t.user}</td>
                      <td>
                        <span
                          className="alert-badge"
                          style={{
                            color: S[t.type]?.c,
                            background: S[t.type]?.bg,
                          }}
                        >
                          {t.type}
                        </span>
                      </td>
                      <td className="font-bold" style={{ color: S[t.type]?.c }}>
                        {t.type === "CR" ? "+" : t.type === "DR" ? "-" : ""}₹
                        {t.amount.toLocaleString("en-IN")}
                      </td>
                      <td style={{ color: "var(--text-dim)" }}>{t.category}</td>
                      <td style={{ color: "var(--text-dim)" }}>{t.bank}</td>
                      <td style={{ color: "var(--text-dim)" }}>{t.method}</td>
                      <td style={{ color: "var(--text-muted)" }}>{t.date}</td>
                      <td>
                        <span
                          className="alert-badge"
                          style={{
                            color: S[t.status]?.c,
                            background: S[t.status]?.bg,
                          }}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td>
                        <span
                          className="alert-badge"
                          style={{
                            color: S[t.risk]?.c,
                            background: S[t.risk]?.bg,
                          }}
                        >
                          {t.risk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div
                  className="text-center py-8 text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  NO RECORDS MATCH QUERY
                </div>
              )}
            </div>
          </div>

          {/* Detail panel */}
          <div className="panel">
            <div className="term-header">TXN DETAIL</div>
            <div className="p-3 space-y-3">
              <div
                className="text-center py-3"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <div
                  className="text-lg font-bold"
                  style={{
                    color: S[selected.type]?.c,
                  }}
                >
                  {selected.type === "CR"
                    ? "+"
                    : selected.type === "DR"
                      ? "-"
                      : ""}
                  ₹{selected.amount.toLocaleString("en-IN")}
                </div>
                <div
                  className="text-xs mt-1"
                  style={{ color: "var(--text-muted)" }}
                >
                  {selected.category}
                </div>
                <div className="flex justify-center gap-2 mt-2">
                  <span
                    className="alert-badge"
                    style={{
                      color: S[selected.status]?.c,
                      background: S[selected.status]?.bg,
                    }}
                  >
                    {selected.status}
                  </span>
                  <span
                    className="alert-badge"
                    style={{
                      color: S[selected.risk]?.c,
                      background: S[selected.risk]?.bg,
                    }}
                  >
                    {selected.risk} RISK
                  </span>
                </div>
              </div>
              {[
                ["TXN ID", selected.id],
                ["USER", selected.user],
                ["TYPE", selected.type],
                ["BANK", selected.bank],
                ["METHOD", selected.method],
                ["DATE/TIME", selected.date],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between text-xs py-1.5"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <span style={{ color: "var(--text-muted)" }}>{k}</span>
                  <span
                    style={{
                      color: k === "TXN ID" ? "var(--accent)" : "var(--text)",
                    }}
                    className="font-mono"
                  >
                    {v}
                  </span>
                </div>
              ))}

              <div className="pt-2 space-y-2">
                <button
                  className="w-full py-1.5 text-[10px] tracking-widest font-bold"
                  style={{
                    background: "var(--accent-dim)",
                    color: "var(--accent)",
                    border: "1px solid var(--accent)",
                  }}
                >
                  ▶ FLAG TRANSACTION
                </button>
                <button
                  className="w-full py-1.5 text-[10px] tracking-widest"
                  style={{
                    background: "var(--panel2)",
                    color: "var(--text-dim)",
                    border: "1px solid var(--border2)",
                  }}
                >
                  ▶ DOWNLOAD RECEIPT
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Aggregates footer */}
        <div className="panel px-4 py-2 grid grid-cols-6 gap-4">
          {[
            ["TOTAL TXNs", filtered.length],
            [
              "TOTAL CREDIT",
              `₹${filtered
                .filter((t) => t.type === "CR")
                .reduce((s, t) => s + t.amount, 0)
                .toLocaleString()}`,
            ],
            [
              "TOTAL DEBIT",
              `₹${filtered
                .filter((t) => t.type === "DR")
                .reduce((s, t) => s + t.amount, 0)
                .toLocaleString()}`,
            ],
            [
              "SUCCESS RATE",
              `${Math.round((filtered.filter((t) => t.status === "OK").length / Math.max(filtered.length, 1)) * 100)}%`,
            ],
            ["FAILED", filtered.filter((t) => t.status === "FAIL").length],
            ["HIGH RISK", filtered.filter((t) => t.risk === "HIGH").length],
          ].map(([l, v], i) => (
            <div key={i}>
              <div className="term-label">{l}</div>
              <div
                className="text-sm font-bold mt-0.5"
                style={{
                  color:
                    i === 4 || i === 5
                      ? "var(--red)"
                      : i === 1
                        ? "var(--green)"
                        : "var(--accent)",
                }}
              >
                {v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ExternalLink, History, RefreshCw } from "lucide-react";
import type { HistoryItem, HistoryPage } from "@/lib/contract/history";
import { explorerUrl } from "@/lib/contract/config";
import { shortAddress } from "@/lib/contract/lifecycle";
import { useEscrow } from "./escrow-provider";
import { walletError } from "./wallet-provider";

const names: Record<string, string> = { Deposited: "Escrow funded", DisputeRaised: "Dispute raised", PaymentReleased: "Payment released", Refunded: "Refunded", DisputeResolved: "Dispute resolved" };

export function ActivityView() {
  const { address, transaction } = useEscrow();
  const requestVersion = useRef(0);
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [next, setNext] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const load = useCallback(async (cursor?: string) => {
    const version = ++requestVersion.current;
    if (!address) { setItems([]); setNext(null); setLoading(false); setError(undefined); return; }
    setLoading(true); setError(undefined);
    try {
      const params = new URLSearchParams({ address });
      if (cursor) params.set("cursor", cursor);
      const response = await fetch(`/api/activity?${params}`);
      if (!response.ok) throw new Error("The Sepolia explorer is unavailable. Please retry.");
      const result = await response.json() as HistoryPage;
      if (version !== requestVersion.current) return;
      setItems((previous) => cursor ? [...previous, ...result.items.filter((item) => !previous.some((old) => old.hash === item.hash))] : result.items);
      setNext(result.next);
    } catch (cause) { if (version === requestVersion.current) setError(walletError(cause)); }
    finally { if (version === requestVersion.current) setLoading(false); }
  }, [address]);
  useEffect(() => { setItems([]); setNext(null); void load(); return () => { ++requestVersion.current; }; }, [load, transaction.phase === "success" ? transaction.hash : undefined]);
  return <main className="content workspace-content"><div className="page-heading"><div className="eyebrow plain">RECORDS</div><h1>Transaction activity</h1><p>Confirmed contract events on Sepolia, indexed by the public explorer.</p></div>
    <section className="panel activity-panel"><div className="panel-heading heading-with-action"><div><div className="eyebrow plain">ON-CHAIN EVENTS</div><h2>Event history</h2></div>
      <button className="button button-secondary" disabled={loading} onClick={() => void load()}><RefreshCw size={16} className={loading ? "spin" : ""} /> Refresh</button></div>
      {error && <div className="notice" role="alert">{error}</div>}
      {!address ? <div className="empty-state"><span className="icon-box"><History size={23} /></span><strong>Unknown</strong><p>Load an escrow to see its activity.</p><Link className="text-button" href="/dashboard">Open dashboard</Link></div> : items.length ? <div className="activity-list">{items.map((item) => <div className="activity-row" key={item.hash}>
        <span className="icon-box"><History size={19} /></span><div className="activity-name"><strong>{names[item.event] || item.event}</strong><span>{new Date(item.timestamp).toLocaleString()}</span></div>
        <span className="muted small" title={item.sender}>{shortAddress(item.sender)}</span><span className="state-badge state-1"><i /> Confirmed</span>
        <a className="address-link" href={`${explorerUrl}/tx/${item.hash}`} target="_blank" rel="noreferrer" title={item.hash}>Transaction <ExternalLink size={14} /></a>
      </div>)}</div> : !loading && !error && <div className="empty-state"><span className="icon-box"><History size={23} /></span><strong>No indexed events found</strong><p>Open the contract on the explorer to check its latest activity.</p></div>}
      {loading && <p className="muted" role="status">Reading Sepolia events…</p>}
      {next && <div className="history-footer"><span className="muted small">Explorer event pages</span><button className="button button-secondary" disabled={loading} onClick={() => void load(next)}>Load earlier</button></div>}
      {address && <a className="text-button inline-link" href={`${explorerUrl}/address/${address}#events`} target="_blank" rel="noreferrer">Open explorer <ExternalLink size={14} /></a>}
    </section>
  </main>;
}

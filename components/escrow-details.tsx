"use client";

import { useState } from "react";
import { Activity, ArrowUpRight, CalendarClock, CircleHelp, Coins, RefreshCw, ShieldCheck, Users, Wallet } from "lucide-react";
import { formatEther } from "viem";
import { sepolia } from "viem/chains";
import { explorerUrl } from "@/lib/contract/config";
import { shortAddress, stateLabels } from "@/lib/contract/lifecycle";
import { useEscrow } from "./escrow-provider";
import { useWallet } from "./wallet-provider";

export function AddressLink({ address }: { address?: string }) {
  if (!address) return <span className="muted">Unknown</span>;
  return <a className="address-link" href={`${explorerUrl}/address/${address}`} target="_blank" rel="noreferrer" title={address}>{shortAddress(address)} <ArrowUpRight size={14} /></a>;
}
export function StateBadge({ state }: { state: number }) {
  return <span className={`state-badge state-${state}`}><i />{stateLabels[state] ?? "Unknown"}</span>;
}
function dateLabel(timestamp: bigint) {
  const date = new Date(Number(timestamp) * 1000);
  return Number.isNaN(date.getTime()) ? "Unavailable" : date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}
export function DataNotice() {
  const { loading, error, refresh } = useEscrow();
  const [refreshing, setRefreshing] = useState(false);
  return <div className="panel data-notice" role="status"><CircleHelp size={23} /><div><strong>{loading ? "Reading Sepolia…" : "Contract data unavailable"}</strong><p>{loading ? "Fetching the latest escrow details." : error || "Check the contract address and Sepolia RPC connection."}</p></div>
    {!loading && <button className="button button-secondary" disabled={refreshing} onClick={async () => { setRefreshing(true); await refresh(); setRefreshing(false); }}><RefreshCw size={16} className={refreshing ? "spin" : ""} /> Retry</button>}
  </div>;
}
export function DashboardDetails() {
  const { address, data, error, loading, refresh } = useEscrow();
  const wallet = useWallet();
  const [refreshing, setRefreshing] = useState(false);
  const people = [["Buyer", data?.buyer], ["Seller", data?.seller], ["Arbiter", data?.arbiter], ["Fee recipient", data?.feeRecipient]];
  return <>
    {address && !data && (error || loading) && <DataNotice />}
    <div className="summary-grid">
      <section className="panel balance-card"><div className="card-label"><span className="icon-box"><Coins size={20} /></span> Escrow balance</div>
        <div className="balance-value">{data ? <>{formatEther(data.balance)} <span>ETH</span></> : "Unknown"}</div><div className="muted small">Sepolia test ETH · Current contract balance</div>
      </section>
      <section className="panel summary-card"><div className="card-label"><Activity size={18} /> Status</div>{data ? <StateBadge state={data.state} /> : <strong className="summary-value">Unknown</strong>}<p className="muted small">Current lifecycle state</p></section>
      <section className="panel summary-card"><div className="card-label"><CalendarClock size={18} /> Deadline</div><strong className="summary-value">{data ? dateLabel(data.deadline) : "Unknown"}</strong><p className="muted small">Local time</p></section>
    </div>
    <div className="detail-grid">
      <section className="panel"><div className="panel-heading"><div className="eyebrow plain">PARTICIPANTS</div><h2>Escrow roles</h2></div>
        <div className="detail-list">{people.map(([label, address]) => <div className="detail-row" key={label}><span><Users size={16} /> {label}</span><AddressLink address={address} /></div>)}</div>
      </section>
      <section className="panel"><div className="panel-heading"><div className="eyebrow plain">CONTRACT</div><h2>Configuration</h2></div>
        <div className="detail-list"><div className="detail-row"><span><ShieldCheck size={16} /> Contract</span><AddressLink address={address} /></div>
          <div className="detail-row"><span><Coins size={16} /> Original deposit</span><strong>{data ? `${formatEther(data.amount)} ETH` : "Unknown"}</strong></div>
          <div className="detail-row"><span>Platform fee</span><strong>{data ? `${Number(data.feePercentage) / 100}%` : "Unknown"}</strong></div>
          <div className="detail-row"><span><Wallet size={16} /> Wallet network</span><strong>{!wallet.address ? "Not connected" : wallet.chainId === sepolia.id ? "Sepolia" : "Wrong network"}</strong></div>
          <div className="detail-row"><span>Read at block</span>{data ? <button className="text-button" disabled={refreshing} onClick={async () => { setRefreshing(true); await refresh(); setRefreshing(false); }}><RefreshCw size={14} className={refreshing ? "spin" : ""} /> {data.blockNumber.toString()}</button> : <strong>Unknown</strong>}</div>
        </div>
      </section>
    </div>
  </>;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CircleDollarSign, Flag, Scale, Undo2, X } from "lucide-react";
import { formatEther } from "viem";
import { type Action, shortAddress } from "@/lib/contract/lifecycle";
import { useEscrow } from "./escrow-provider";
import { useWallet } from "./wallet-provider";

const details = {
  release: { title: "Release funds", description: "Pay the seller and send the configured platform fee to the fee recipient. This completes the escrow.", icon: CircleDollarSign },
  refund: { title: "Request refund", description: "Return the escrow amount to the buyer. This is available once the deadline has passed.", icon: Undo2 },
  dispute: { title: "Raise dispute", description: "Mark the escrow as disputed. The arbiter will then decide whether the buyer or seller receives the funds.", icon: Flag },
  sellerWins: { title: "Resolve for seller", description: "Complete the escrow by paying the seller, less the platform fee.", icon: Scale },
  buyerWins: { title: "Resolve for buyer", description: "Resolve the dispute by returning the escrow amount to the buyer.", icon: Scale },
};

export function EscrowActions({ disputeOnly = false }: { disputeOnly?: boolean }) {
  const { address, data, actions, execute, transaction } = useEscrow();
  const wallet = useWallet();
  const [selected, setSelected] = useState<Action>();
  const dialog = useRef<HTMLDivElement>(null);
  const visible = actions.filter((action) => disputeOnly ? action === "sellerWins" || action === "buyerWins" : true);
  const busy = transaction.phase === "wallet" || transaction.phase === "pending";
  useEffect(() => {
    if (!selected) return;
    const previous = document.activeElement as HTMLElement | null;
    dialog.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(undefined);
      if (event.key === "Tab" && dialog.current) {
        const items = dialog.current.querySelectorAll<HTMLElement>("button:not(:disabled), a[href]");
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); previous?.focus(); };
  }, [selected]);
  return <section className="panel actions-panel">
    <div className="panel-heading"><div><div className="eyebrow plain">{disputeOnly ? "ARBITER" : "WORKSPACE"}</div><h2>{disputeOnly ? "Resolution controls" : "Escrow actions"}</h2></div></div>
    {visible.length > 0 ? <div className="action-list">{visible.map((action) => {
      const { icon: Icon, title } = details[action];
      return <button className="action-row" key={action} disabled={busy} onClick={() => setSelected(action)}><span className="action-icon"><Icon size={18} /></span><span>{title}</span><ArrowRight size={16} /></button>;
    })}</div> : <p className="empty-copy">{!address ? "Load an escrow on the dashboard to see available actions." : !wallet.address ? "Connect the wallet assigned to this escrow to see available actions." : "No actions are currently available for this wallet and escrow state."}</p>}
    {selected && data && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(undefined); }}>
      <div className="modal" ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="action-title">
        <button className="icon-button modal-close" aria-label="Close" onClick={() => setSelected(undefined)}><X size={19} /></button>
        <span className="icon-box"><Scale size={22} /></span><h2 id="action-title">{details[selected].title}</h2>
        <p>{details[selected].description}</p>
        <div className="modal-details"><div><span>Escrow amount</span><strong>{formatEther(data.amount)} ETH</strong></div><div><span>Signing wallet</span><strong>{wallet.address ? shortAddress(wallet.address) : "Disconnected"}</strong></div><div><span>Network</span><strong>Sepolia</strong></div></div>
        <p className="small muted">MetaMask will ask you to review the transaction and network fee.</p>
        <div className="modal-buttons"><button className="button button-secondary" onClick={() => setSelected(undefined)}>Cancel</button><button className="button button-primary" disabled={busy || !actions.includes(selected)} onClick={() => { const action = selected; setSelected(undefined); void execute(action); }}><Check size={16} /> Continue to MetaMask</button></div>
      </div>
    </div>}
  </section>;
}

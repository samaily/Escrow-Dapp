"use client";

import { formatEther } from "viem";
import { Scale } from "lucide-react";
import { useEscrow } from "./escrow-provider";
import { AddressLink, DataNotice, StateBadge } from "./escrow-details";
import { EscrowActions } from "./escrow-actions";

export function DisputeView() {
  const { address, data, error, loading } = useEscrow();
  return <main className="content workspace-content"><div className="page-heading"><div className="eyebrow plain">CASE MANAGEMENT</div><h1>Disputes</h1><p>Review the dispute state and the arbiter’s resolution options.</p></div>
    {address && !data && (error || loading) && <DataNotice />}
    <div className="detail-grid">
      <section className="panel"><div className="panel-heading"><div className="eyebrow plain">CURRENT CASE</div><h2>Dispute overview</h2></div>
        <div className="detail-list"><div className="detail-row"><span>Status</span>{data ? <StateBadge state={data.state} /> : <strong>Unknown</strong>}</div>
          <div className="detail-row"><span>Buyer</span><AddressLink address={data?.buyer} /></div>
          <div className="detail-row"><span>Seller</span><AddressLink address={data?.seller} /></div>
          <div className="detail-row"><span>Arbiter</span><AddressLink address={data?.arbiter} /></div>
          <div className="detail-row"><span>Balance held</span><strong>{data ? `${formatEther(data.balance)} ETH` : "Unknown"}</strong></div>
        </div><p className="muted small">A Completed or Refunded state can follow a dispute resolution or a regular settlement. Check Activity for the DisputeResolved event.</p>
      </section>
      <EscrowActions disputeOnly />
    </div>
    <section className="transparency"><span className="icon-box"><Scale size={22} /></span><div><h2>How disputes work</h2><p>The buyer or seller can raise a dispute before the deadline while the escrow is funded. Only the arbiter can resolve an active dispute.</p></div></section>
  </main>;
}

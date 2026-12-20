"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DashboardDetails } from "./escrow-details";
import { EscrowActions } from "./escrow-actions";
import { EscrowPicker } from "./escrow-picker";

export function DashboardView() {
  return <main className="content workspace-content">
    <div className="page-heading"><div className="eyebrow plain">WORKSPACE</div><h1>Escrow dashboard</h1><p>Review the live contract and the actions available to your wallet.</p></div>
    <EscrowPicker />
    <DashboardDetails />
    <div className="detail-grid lower-grid"><EscrowActions /><section className="panel"><div className="panel-heading"><div className="eyebrow plain">RECORDS</div><h2>Transaction activity</h2></div>
      <p className="muted">View confirmed contract events and their transaction links on Sepolia.</p><Link href="/activity" className="text-button inline-link">Open activity <ArrowRight size={16} /></Link>
    </section></div>
  </main>;
}

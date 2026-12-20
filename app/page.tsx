import Link from "next/link";
import { ArrowRight, Blocks, Eye, FileCheck2, Handshake, LockKeyhole, Network, Wallet } from "lucide-react";
import { VaultIllustration } from "@/components/vault-illustration";

const steps = [
  { icon: Wallet, title: "Fund the escrow", text: "At deployment, the escrow receives Sepolia ETH and the buyer, seller and arbiter addresses." },
  { icon: Handshake, title: "Agree on delivery", text: "The buyer can release payment when the work is complete. Either party can raise a dispute before the deadline." },
  { icon: FileCheck2, title: "Settle the payment", text: "The seller receives payment after release, or the arbiter resolves a dispute for either party." },
];

export default function Home() {
  return <main className="content home-content">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse-dot" /> ETHEREUM SEPOLIA</div>
        <h1>Escrow with<br /><span>clarity.</span></h1>
        <p>Explore a transparent escrow lifecycle on Ethereum. Track funds, review participants and manage disputes from one workspace.</p>
        <div className="hero-buttons flex flex-wrap items-center"><Link className="button button-primary button-large" href="/dashboard">Open dashboard <ArrowRight size={18} /></Link><a className="button button-secondary button-large" href="#how-it-works">How it works</a></div>
      </div>
      <div className="hero-art"><VaultIllustration /><span className="art-caption"><LockKeyhole size={14} /> Escrow contract</span></div>
    </section>
    <div className="feature-strip">
      <div><Blocks size={20} /><span>On-chain escrow</span></div>
      <div><Eye size={20} /><span>Public transaction history</span></div>
      <div><Network size={20} /><span>Sepolia test network</span></div>
    </div>
    <section id="how-it-works" className="section-block">
      <div className="section-heading"><div className="eyebrow plain">THE PROCESS</div><h2>How escrow works</h2><p>Three steps from funding to settlement.</p></div>
      <div className="step-grid grid">{steps.map(({ icon: Icon, title, text }, index) => <article className="step-card" key={title}>
        <div className="step-top"><span className="icon-box"><Icon size={22} /></span><span className="step-number">0{index + 1}</span></div>
        <h3>{title}</h3><p>{text}</p>
      </article>)}</div>
    </section>
    <section className="transparency"><span className="icon-box"><Eye size={22} /></span><div><h2>Built for transparency</h2><p>Contract details and confirmed events are public on Sepolia. Wallets sign their own transactions. This project uses test ETH only.</p></div></section>
  </main>;
}

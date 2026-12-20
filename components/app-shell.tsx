"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ArrowRight, Check, ChevronDown, LogOut, Wallet } from "lucide-react";
import { sepolia } from "viem/chains";
import { shortAddress } from "@/lib/contract/lifecycle";
import { useWallet } from "./wallet-provider";

export function BrandMark() {
  return <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
    <path d="M19 2.5 33.5 10.8v16.4L19 35.5 4.5 27.2V10.8L19 2.5Z" stroke="#99A6FF" strokeWidth="2" />
    <path d="m10 14 9 5.2 9-5.2M10 20l9 5.2 9-5.2M19 19.2v10" stroke="#7285FF" strokeWidth="2" strokeLinejoin="round" />
  </svg>;
}

const links = [["/", "Overview"], ["/dashboard", "Dashboard"], ["/disputes", "Disputes"], ["/activity", "Activity"]];

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const wallet = useWallet();
  const [menu, setMenu] = useState(false);
  return <div className="app-frame">
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="brand" aria-label="Escrow Studio home"><BrandMark /><span>Escrow<span className="brand-light"> Studio</span></span></Link>
        <nav className="nav-links" aria-label="Main navigation">
          {links.map(([href, label]) => <Link key={href} href={href} className={path === href ? "nav-active" : ""} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <span className="network-pill"><i /> Sepolia</span>
          <div className="wallet-wrap">
            <button className="button button-primary wallet-button" onClick={() => wallet.address ? setMenu(!menu) : void wallet.connect()} disabled={wallet.busy} aria-expanded={wallet.address ? menu : undefined}>
              <Wallet size={17} /> {wallet.busy ? "Connecting…" : wallet.address ? shortAddress(wallet.address) : "Connect wallet"} {wallet.address && <ChevronDown size={15} />}
            </button>
            {menu && wallet.address && <div className="wallet-menu">
              <span className="muted small">Connected account</span><code>{wallet.address}</code>
              <button onClick={() => { wallet.disconnect(); setMenu(false); }}><LogOut size={16} /> Disconnect</button>
            </div>}
          </div>
        </div>
      </div>
    </header>
    {(wallet.error || (wallet.address && wallet.chainId !== sepolia.id)) && <div className="notice-wrap">
      {wallet.error && <div className="notice" role="alert">{wallet.error}</div>}
      {wallet.address && wallet.chainId !== sepolia.id && <div className="notice">Your wallet is on another network. <button className="text-button" disabled={wallet.busy} onClick={() => void wallet.switchNetwork()}>Switch to Sepolia <ArrowRight size={15} /></button></div>}
    </div>}
    {children}
    <footer className="footer"><div className="footer-inner"><span className="footer-brand"><BrandMark /> Escrow Studio</span><span><Check size={15} /> Ethereum Sepolia testnet</span></div></footer>
  </div>;
}

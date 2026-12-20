"use client";

import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { useEscrow } from "./escrow-provider";

export function EscrowPicker() {
  const { address, selectAddress, clearAddress, transaction } = useEscrow();
  const [error, setError] = useState<string>();
  const busy = transaction.phase === "wallet" || transaction.phase === "pending";
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get("address") || "");
    if (!selectAddress(value)) { setError("Enter a valid Ethereum contract address. Wait for any pending transaction to finish."); return; }
    setError(undefined);
  };
  return <section className="panel escrow-picker">
    <div className="eyebrow plain">SEPOLIA CONTRACT</div><h2>Load an escrow</h2>
    <p className="muted small">Paste a Sepolia escrow contract address to load its participants and balance.</p>
    <form onSubmit={submit} className="picker-form">
      <label className="sr-only" htmlFor="escrow-address">Sepolia escrow contract address</label>
      <input key={address} id="escrow-address" name="address" defaultValue={address || ""} placeholder="0x…" autoComplete="off" spellCheck={false} disabled={busy} required />
      <button className="button button-primary" disabled={busy} type="submit"><Search size={16} /> Load escrow</button>
      {address && <button className="button button-secondary" disabled={busy} type="button" onClick={() => { clearAddress(); setError(undefined); }}>Clear</button>}
    </form>
    {error && <p className="picker-error" role="alert">{error}</p>}
  </section>;
}

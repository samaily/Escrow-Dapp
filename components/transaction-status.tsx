"use client";

import { CheckCircle2, ExternalLink, LoaderCircle, X, AlertCircle } from "lucide-react";
import { explorerUrl } from "@/lib/contract/config";
import { useEscrow } from "./escrow-provider";

export function TransactionStatus() {
  const { transaction, clearTransaction } = useEscrow();
  if (transaction.phase === "idle") return null;
  const waiting = transaction.phase === "wallet" || transaction.phase === "pending";
  const Icon = waiting ? LoaderCircle : transaction.phase === "success" ? CheckCircle2 : AlertCircle;
  const title = { wallet: "Wallet confirmation", pending: "Transaction pending", success: "Transaction confirmed", error: "Transaction failed", unknown: "Confirmation unknown" }[transaction.phase];
  return <aside className="transaction-toast" role="status" aria-live="polite">
    <Icon className={waiting ? "spin" : ""} size={21} /><div><strong>{title}</strong><p>{transaction.message}</p>
      {transaction.hash && <a href={`${explorerUrl}/tx/${transaction.hash}`} target="_blank" rel="noreferrer">View on Sepolia <ExternalLink size={14} /></a>}
    </div>{!waiting && <button className="icon-button" aria-label="Dismiss transaction status" onClick={clearTransaction}><X size={17} /></button>}
  </aside>;
}

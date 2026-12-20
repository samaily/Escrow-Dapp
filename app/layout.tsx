import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { WalletProvider } from "@/components/wallet-provider";
import { EscrowProvider } from "@/components/escrow-provider";
import { AppShell } from "@/components/app-shell";
import { TransactionStatus } from "@/components/transaction-status";

export const metadata: Metadata = {
  title: "Escrow | Sepolia",
  description: "An Ethereum Sepolia escrow application.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body><WalletProvider><EscrowProvider><AppShell>{children}<TransactionStatus /></AppShell></EscrowProvider></WalletProvider></body></html>;
}

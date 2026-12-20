"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { sepolia } from "viem/chains";
import { getAddress, isAddress, type Address, type Hash } from "viem";
import { escrowAbi } from "@/lib/contract/abi";
import { publicClient } from "@/lib/contract/config";
import { availableActions, type Action } from "@/lib/contract/lifecycle";
import { readEscrow, type EscrowSnapshot } from "@/lib/contract/read";
import { useWallet, walletError } from "./wallet-provider";

type Transaction = { phase: "idle" | "wallet" | "pending" | "success" | "error" | "unknown"; hash?: Hash; message?: string };
type EscrowContextValue = {
  address?: Address; selectAddress: (value: string) => boolean; clearAddress: () => void;
  data?: EscrowSnapshot; loading: boolean; error?: string; refresh: () => Promise<void>;
  transaction: Transaction; execute: (action: Action) => Promise<void>; clearTransaction: () => void;
  actions: Action[];
};
const EscrowContext = createContext<EscrowContextValue | undefined>(undefined);

export function EscrowProvider({ children }: { children: ReactNode }) {
  const wallet = useWallet();
  const [address, setAddress] = useState<Address>();
  const [initialized, setInitialized] = useState(false);
  const [data, setData] = useState<EscrowSnapshot>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [transaction, setTransaction] = useState<Transaction>({ phase: "idle" });
  const locked = useRef(false);
  const readVersion = useRef(0);
  const selectedAddress = useRef<Address | undefined>(undefined);
  useEffect(() => {
    const restore = () => {
      const value = new URL(window.location.href).searchParams.get("escrow");
      if (locked.current) return;
      const restored = value && isAddress(value, { strict: false }) ? getAddress(value) : undefined;
      if (restored === selectedAddress.current) return;
      selectedAddress.current = restored;
      ++readVersion.current;
      setAddress(restored); setData(undefined); setError(undefined); setLoading(!!restored);
    };
    restore(); setInitialized(true);
    window.addEventListener("popstate", restore);
    return () => { window.removeEventListener("popstate", restore); };
  }, []);
  const selectAddress = (value: string) => {
    if (locked.current || !isAddress(value.trim(), { strict: false })) return false;
    const next = getAddress(value.trim());
    if (next === address) return true;
    ++readVersion.current;
    setData(undefined); setError(undefined); setLoading(true); setTransaction({ phase: "idle" });
    selectedAddress.current = next;
    setAddress(next);
    const url = new URL(window.location.href);
    url.searchParams.set("escrow", next);
    window.history.replaceState(null, "", url);
    return true;
  };
  const clearAddress = () => {
    if (locked.current) return;
    ++readVersion.current;
    selectedAddress.current = undefined;
    setAddress(undefined); setData(undefined); setError(undefined); setLoading(false);
    setTransaction({ phase: "idle" });
    const url = new URL(window.location.href);
    url.searchParams.delete("escrow");
    window.history.replaceState(null, "", url);
  };
  const refresh = useCallback(async () => {
    const version = ++readVersion.current;
    try {
      if (!address) { setLoading(false); return; }
      const snapshot = await readEscrow(address);
      if (version === readVersion.current) { setData(snapshot); setError(undefined); }
    } catch (cause) {
      if (version === readVersion.current) { setData(undefined); setError(walletError(cause)); }
    } finally { if (version === readVersion.current) setLoading(false); }
  }, [address]);
  useEffect(() => {
    if (!initialized || !address) return;
    void refresh();
    const timer = window.setInterval(() => { void refresh(); }, 20_000);
    return () => { window.clearInterval(timer); ++readVersion.current; };
  }, [refresh, initialized, address]);

  const actions = data && wallet.address && wallet.chainId === sepolia.id
    ? availableActions(data.state, data.deadline, data.timestamp, data, wallet.address) : [];

  const execute = async (action: Action) => {
    if (locked.current) return;
    locked.current = true;
    let hash: Hash | undefined;
    setTransaction({ phase: "wallet", message: "Checking the latest escrow state…" });
    try {
      if (!wallet.address || wallet.chainId !== sepolia.id || !address) throw new Error("Connect a Sepolia wallet first.");
      const client = wallet.walletClient();
      const [chainId, accounts, snapshot] = await Promise.all([client.getChainId(), client.getAddresses(), readEscrow(address)]);
      if (chainId !== sepolia.id || accounts[0]?.toLowerCase() !== wallet.address.toLowerCase()) throw new Error("Wallet account or network changed. Reconnect and try again.");
      if (!availableActions(snapshot.state, snapshot.deadline, snapshot.timestamp, snapshot, wallet.address).includes(action)) throw new Error("This action is no longer available.");
      const base = { address, abi: escrowAbi, account: wallet.address } as const;
      setTransaction({ phase: "wallet", message: "Confirm the transaction in MetaMask." });
      if (action === "sellerWins" || action === "buyerWins") {
        const { request } = await publicClient.simulateContract({ ...base, functionName: "resolveDispute", args: [action === "sellerWins"] });
        hash = await client.writeContract(request);
      } else {
        const functionName = action === "release" ? "releaseFunds" : action === "refund" ? "requestRefund" : "raiseDispute";
        const { request } = await publicClient.simulateContract({ ...base, functionName });
        hash = await client.writeContract(request);
      }
      setTransaction({ phase: "pending", hash, message: "Waiting for Sepolia confirmation…" });
      const receipt = await publicClient.waitForTransactionReceipt({ hash, timeout: 180_000 });
      if (receipt.status !== "success") throw new Error("The transaction reverted on Sepolia.");
      setTransaction({ phase: "success", hash, message: "Transaction confirmed on Sepolia." });
      await refresh();
    } catch (cause) {
      setTransaction({ phase: hash && !(cause instanceof Error && cause.message.includes("reverted on Sepolia")) ? "unknown" : "error", hash,
        message: hash && !(cause instanceof Error && cause.message.includes("reverted on Sepolia"))
          ? "Confirmation could not be checked. Open the explorer link to verify the result before retrying." : walletError(cause) });
    } finally { locked.current = false; }
  };
  const clearTransaction = () => { if (!locked.current) setTransaction({ phase: "idle" }); };
  return <EscrowContext.Provider value={{ address, selectAddress, clearAddress, data, loading, error, refresh, transaction, execute, clearTransaction, actions }}>{children}</EscrowContext.Provider>;
}
export function useEscrow() {
  const context = useContext(EscrowContext);
  if (!context) throw new Error("EscrowProvider is required");
  return context;
}

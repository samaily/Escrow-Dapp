"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { createWalletClient, custom, getAddress, type Address, type EIP1193Provider } from "viem";
import { sepolia } from "viem/chains";

type Provider = EIP1193Provider & {
  isMetaMask?: boolean;
  providers?: Provider[];
  on?: (event: string, listener: (...args: never[]) => void) => void;
  removeListener?: (event: string, listener: (...args: never[]) => void) => void;
};
declare global { interface Window { ethereum?: Provider } }

function getProvider() {
  const injected = window.ethereum;
  return injected?.providers?.find((provider) => provider.isMetaMask) ?? injected;
}

type WalletContextValue = {
  address?: Address; chainId?: number; busy: boolean; error?: string;
  connect: () => Promise<void>; disconnect: () => void; switchNetwork: () => Promise<void>;
  walletClient: () => ReturnType<typeof makeWalletClient>;
};
function makeWalletClient() {
  const provider = getProvider();
  if (!provider) throw new Error("MetaMask was not found. Install it and refresh this page.");
  return createWalletClient({ chain: sepolia, transport: custom(provider) });
}
const WalletContext = createContext<WalletContextValue | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<Address>();
  const [chainId, setChainId] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const update = useCallback(async () => {
    const provider = getProvider();
    if (!provider) return;
    const [accounts, chain] = await Promise.all([
      provider.request({ method: "eth_accounts" }), provider.request({ method: "eth_chainId" }),
    ]);
    setAddress(accounts[0] ? getAddress(accounts[0]) : undefined);
    setChainId(Number(BigInt(chain)));
  }, []);

  useEffect(() => {
    const provider = getProvider();
    if (!provider) return;
    const refresh = () => { void update().catch(() => { setAddress(undefined); setChainId(undefined); }); };
    const clear = () => { setAddress(undefined); setChainId(undefined); };
    if (sessionStorage.getItem("escrow-connected") === "yes") refresh();
    provider.on?.("accountsChanged", refresh);
    provider.on?.("chainChanged", refresh);
    provider.on?.("disconnect", clear);
    return () => {
      provider.removeListener?.("accountsChanged", refresh);
      provider.removeListener?.("chainChanged", refresh);
      provider.removeListener?.("disconnect", clear);
    };
  }, [update]);

  const connect = async () => {
    setError(undefined); setBusy(true);
    try {
      const provider = getProvider();
      if (!provider) throw new Error("MetaMask was not found. Install it and refresh this page.");
      await provider.request({ method: "eth_requestAccounts" });
      await update();
      sessionStorage.setItem("escrow-connected", "yes");
    } catch (cause) { setError(walletError(cause)); } finally { setBusy(false); }
  };
  const disconnect = () => {
    sessionStorage.removeItem("escrow-connected"); setAddress(undefined); setChainId(undefined); setError(undefined);
  };
  const switchNetwork = async () => {
    setError(undefined); setBusy(true);
    try {
      const provider = getProvider();
      if (!provider) throw new Error("MetaMask was not found.");
      await provider.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0xaa36a7" }] });
      await update();
    } catch (cause) { setError(walletError(cause)); } finally { setBusy(false); }
  };
  return <WalletContext.Provider value={{ address, chainId, busy, error, connect, disconnect, switchNetwork, walletClient: makeWalletClient }}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) throw new Error("WalletProvider is required");
  return context;
}

export function walletError(cause: unknown): string {
  if (cause && typeof cause === "object" && "code" in cause && cause.code === 4001) return "The wallet request was declined.";
  if (cause instanceof Error) {
    const message = cause.message;
    if (/user rejected|user denied|rejected the request/i.test(message)) return "The wallet request was declined.";
    if (/insufficient funds/i.test(message)) return "Not enough Sepolia ETH for the network fee.";
    return message.split("\n")[0].slice(0, 240);
  }
  return "Something went wrong. Please try again.";
}

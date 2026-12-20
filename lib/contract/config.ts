import { createPublicClient, http } from "viem";
import { sepolia } from "viem/chains";

export const explorerUrl = "https://sepolia.etherscan.io";
export const publicClient = createPublicClient({
  chain: sepolia,
  transport: http(process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL || undefined, { timeout: 15_000 }),
});

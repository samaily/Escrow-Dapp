import { escrowAbi } from "./abi";
import type { Address } from "viem";
import { publicClient } from "./config";

export async function readEscrow(address: Address) {
  const block = await publicClient.getBlock();
  const base = { address, abi: escrowAbi, blockNumber: block.number } as const;
  const [buyer, seller, arbiter, feeRecipient, amount, feePercentage, deadline, state, balance] = await Promise.all([
    publicClient.readContract({ ...base, functionName: "buyer" }),
    publicClient.readContract({ ...base, functionName: "seller" }),
    publicClient.readContract({ ...base, functionName: "arbiter" }),
    publicClient.readContract({ ...base, functionName: "feeRecipient" }),
    publicClient.readContract({ ...base, functionName: "amount" }),
    publicClient.readContract({ ...base, functionName: "feePercentage" }),
    publicClient.readContract({ ...base, functionName: "deadline" }),
    publicClient.readContract({ ...base, functionName: "state" }),
    publicClient.readContract({ ...base, functionName: "getBalance" }),
  ]);
  if (state > 3) throw new Error("The contract returned an unknown escrow state.");
  return { buyer, seller, arbiter, feeRecipient, amount, feePercentage, deadline, state, balance,
    blockNumber: block.number, timestamp: block.timestamp };
}
export type EscrowSnapshot = Awaited<ReturnType<typeof readEscrow>>;

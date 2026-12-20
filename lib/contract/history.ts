import type { Address, Hash } from "viem";

export type HistoryItem = { hash: Hash; sender: Address; block: number; timestamp: number; event: string };
export type HistoryPage = { items: HistoryItem[]; next: string | null };

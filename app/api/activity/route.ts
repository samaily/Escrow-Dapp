import { decodeEventLog, getAddress, isAddress, isHash, type Address, type Hash, type Hex } from "viem";
import { escrowAbi } from "@/lib/contract/abi";
import type { HistoryItem, HistoryPage } from "@/lib/contract/history";

const explorerApi = "https://eth-sepolia.blockscout.com/api/v2";
const priority: Record<string, number> = { Deposited: 0, DisputeRaised: 1, PaymentReleased: 2, Refunded: 2, DisputeResolved: 3 };
type ExplorerLog = { data: string; topics: (string | null)[]; transaction_hash: string; block_number: number };
type ExplorerPage = { items: ExplorerLog[]; next_page_params: Record<string, string | number> | null };
type ExplorerTransaction = { from: { hash: string }; timestamp: string; status: string };

function validCursor(value: string) {
  const params = new URLSearchParams(value);
  return [...params].every(([key, entry]) => /^[a-z_]{1,32}$/.test(key) && /^\d{1,20}$/.test(entry)) && [...params].length <= 5;
}
async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error("Explorer unavailable");
  return await response.json() as T;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const requested = params.get("address");
  const address = requested && isAddress(requested, { strict: false }) ? getAddress(requested) : undefined;
  if (!address) return Response.json({ error: "Invalid escrow address." }, { status: 400 });
  const cursor = params.get("cursor") || "";
  if (cursor && !validCursor(cursor)) return Response.json({ error: "Invalid cursor." }, { status: 400 });
  try {
    const page = await getJson<ExplorerPage>(`${explorerApi}/addresses/${address}/logs${cursor ? `?${cursor}` : ""}`);
    const entries = new Map<Hash, { event: string; block: number }>();
    for (const log of page.items) {
      if (!isHash(log.transaction_hash) || !log.topics[0]) continue;
      const topics = log.topics.filter((topic): topic is string => !!topic) as [Hex, ...Hex[]];
      try {
        const decoded = decodeEventLog({ abi: escrowAbi, data: log.data as Hex, topics, strict: true });
        const event = decoded.eventName;
        if (!(event in priority)) continue;
        const previous = entries.get(log.transaction_hash);
        if (!previous || priority[event] > priority[previous.event]) entries.set(log.transaction_hash, { event, block: log.block_number });
      } catch { /* Ignore logs that do not match the escrow ABI. */ }
    }
    const items: HistoryItem[] = (await Promise.all([...entries].map(async ([hash, entry]) => {
      const tx = await getJson<ExplorerTransaction>(`${explorerApi}/transactions/${hash}`);
      if (tx.status !== "ok" || !isAddress(tx.from.hash, { strict: false })) return undefined;
      return { hash, ...entry, sender: tx.from.hash as Address, timestamp: Date.parse(tx.timestamp) };
    }))).filter((item): item is HistoryItem => item !== undefined);
    const next = page.next_page_params ? new URLSearchParams(Object.entries(page.next_page_params).map(([key, value]) => [key, String(value)])).toString() : null;
    const result: HistoryPage = { items, next };
    return Response.json(result);
  } catch {
    return Response.json({ error: "The Sepolia explorer is unavailable. Please retry." }, { status: 502 });
  }
}

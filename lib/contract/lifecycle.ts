export type EscrowState = 0 | 1 | 2 | 3;
export type Action = "release" | "refund" | "dispute" | "sellerWins" | "buyerWins";
export type Parties = { buyer: string; seller: string; arbiter: string };

export const stateLabels = ["Funded", "Completed", "Refunded", "Disputed"] as const;

// These rules mirror the supplied contract. The contract makes the final decision.
export function availableActions(state: number, deadline: bigint, now: bigint, parties: Parties, account?: string): Action[] {
  if (!account) return [];
  const same = (address: string) => address.toLowerCase() === account.toLowerCase();
  const buyer = same(parties.buyer);
  const seller = same(parties.seller);
  const arbiter = same(parties.arbiter);
  const actions: Action[] = [];
  if (state === 0) {
    if (buyer) actions.push("release");
    if (buyer && now >= deadline) actions.push("refund");
    if ((buyer || seller) && now < deadline) actions.push("dispute");
  }
  if (state === 3 && arbiter) actions.push("sellerWins", "buyerWins");
  return actions;
}

export function shortAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

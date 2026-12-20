
# Escrow Studio

A dashboard for exploring Ethereum Sepolia escrow contracts. Load a contract address to see its participants, balance, deadline and status, then connect MetaMask to view the actions available to your wallet.

Built with Next.js, TypeScript, Tailwind CSS, viem and Lucide React. This project uses the Sepolia test network.

## Try the demo

1. Open the dashboard.
2. Paste the example escrow address below into **Load an escrow**.
3. Select **Load escrow** to read its current on-chain details.
4. Visit **Disputes** or **Activity** to explore the selected escrow.

**Example Sepolia escrow**

`0xA3c6ead35cB470c390DF5A538225D500289949f1`

[View the contract on Sepolia Etherscan](https://sepolia.etherscan.io/address/0xA3c6ead35cB470c390DF5A538225D500289949f1#code)

The dashboard starts empty and displays **Unknown** until you load a contract. You can load another Sepolia deployment that implements the same interface as `lib/contract/abi.ts`. Other escrow designs may use different functions or states and are not supported automatically.

Public details can be viewed without a wallet. Transaction controls appear only for the assigned participant when the contract state permits the action. The example contract’s state can change, so available actions may vary.

If MetaMask displays a warning, stop and do not approve a transaction. The dashboard’s public details remain available without connecting a wallet.

## Features

- **Dashboard** — Read the buyer, seller, arbiter, fee recipient, balance, original deposit, deadline, fee and state from the selected contract.
- **Wallet connection** — Connect MetaMask and switch to Sepolia for available transactions.
- **Disputes** — View the current dispute and, when applicable, choose an outcome as the arbiter.
- **Activity** — Browse indexed contract events with transaction links and timestamps.
- **Transaction feedback** — Review an action before opening MetaMask, then follow its pending and confirmation status.
- **Responsive layout** — Navigate the interface on desktop and mobile.

## Escrow lifecycle

| State | What can happen |
| --- | --- |
| Funded | The buyer can release payment. At or after the deadline, the buyer can request a refund. Before the deadline, the buyer or seller can raise a dispute. |
| Disputed | The arbiter can resolve the dispute for the buyer or seller. |
| Completed | The seller has been paid, with the configured fee deducted. |
| Refunded | The escrow amount has been returned to the buyer. |

Fees are expressed in basis points. For example, `200` basis points equals `2%`. The contract determines whether a transaction can succeed.

## Run locally

Install Node.js 24, then open a terminal in the project folder.

```powershell
npm.cmd ci
npm.cmd run dev
```

Visit [http://localhost:3000](http://localhost:3000). On macOS or Linux, use `npm` in place of `npm.cmd`.

To run the checks

```powershell
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Select **Next.js** as the framework if needed. Set the root directory to the folder containing `package.json` and `app/`.
4. Choose **Deploy**. The default install and build commands are sufficient.

The app uses a public Sepolia RPC by default. To use another browser-accessible Sepolia endpoint, set `NEXT_PUBLIC_SEPOLIA_RPC_URL` in the project environment settings and redeploy. Variables prefixed with `NEXT_PUBLIC_` are visible to the browser.

Deploying the website does not deploy a Solidity contract. Load an existing compatible deployment in the dashboard.

## Project structure

```text
app/                 Pages and activity API route
components/          Dashboard, wallet, disputes and transaction views
contracts/           Solidity source for the escrow design
lib/contract/        ABI, Sepolia client, reads and lifecycle rules
tests/               Lifecycle tests
```

The dashboard reads a consistent snapshot from one Sepolia block. The activity page uses the public Blockscout event index, which may take time to reflect new events.

## Project status

The production build, TypeScript checks and lifecycle tests have passed locally. Signed transactions still need end-to-end testing with the assigned Sepolia wallets.

[GitHub repository](https://github.com/samaily/Escrow-Dapp) · [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)

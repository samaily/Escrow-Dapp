# Escrow Studio

A Sepolia-only escrow dashboard built with Next.js, TypeScript, Tailwind CSS, viem and Lucide React. Paste a compatible escrow contract address to load its participants, balance, deadline and state. Until an address is loaded, the dashboard shows Unknown.

## Deploy to Vercel

1. Put the **contents of this folder** in a GitHub repository. `package.json` should be at the repository root.
2. In Vercel, choose **Add New → Project**, import that repository and select **Next.js** as the framework if it is not detected automatically.
3. Leave the root directory as `.` when `package.json` is at the repository root. If this folder is inside a larger repository, select `escrow-studio-vercel` as the root directory.
4. Choose **Deploy**. The default build and install commands are sufficient.
5. Open the deployment URL. Go to Dashboard, paste a compatible Sepolia escrow address and select **Load escrow**.

No environment variables are required for the default public Sepolia RPC. Optionally set `NEXT_PUBLIC_SEPOLIA_RPC_URL` in Vercel project settings to another browser-accessible Sepolia RPC endpoint, then redeploy. Values starting with `NEXT_PUBLIC_` are visible in the browser.

The Solidity file in `contracts/Escrow.sol` is included for reference. This website connects to an already deployed escrow. Deploying the website does not deploy a new Solidity contract.

## Run locally

Use Node.js 24 and run these commands from this folder.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000. On macOS or Linux use `npm` instead of `npm.cmd`.

```powershell
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
```

## How to use it

- Load a Sepolia escrow using the dashboard picker. The contract must implement the same functions and events as `lib/contract/abi.ts`.
- Connect MetaMask and switch to Sepolia to see actions available to the assigned participant.
- The buyer can release a funded escrow or request a refund after its deadline. The buyer or seller can raise a dispute before the deadline. The arbiter can resolve an active dispute.
- Activity uses the public Sepolia Blockscout event index. The index may take time to show new events.
- Select **Clear** to return to the empty dashboard.

## Project layout

- `app/` contains the pages and the activity API route.
- `components/` contains the dashboard, address picker, wallet connection and transaction views.
- `lib/contract/abi.ts` contains the verified ABI for the original Sepolia deployment.
- `lib/contract/read.ts` reads the selected contract.
- `lib/contract/lifecycle.ts` describes which actions are available for each role and state.
- `tests/` contains lifecycle tests.
- `contracts/` contains the supplied Solidity source.

The production build and lifecycle tests were checked locally. Signed transactions still need to be tested with the assigned Sepolia wallets.

Deployment reference: [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs).

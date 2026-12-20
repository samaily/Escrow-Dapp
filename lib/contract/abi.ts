// Verified ABI from Sourcify, Sepolia address 0xA3c6ead35cB470c390DF5A538225D500289949f1.
export const escrowAbi = [
    {
        "type":  "constructor",
        "inputs":  [
                       {
                           "name":  "_buyer",
                           "type":  "address",
                           "internalType":  "address"
                       },
                       {
                           "name":  "_seller",
                           "type":  "address",
                           "internalType":  "address payable"
                       },
                       {
                           "name":  "_arbiter",
                           "type":  "address",
                           "internalType":  "address"
                       },
                       {
                           "name":  "_feeRecipient",
                           "type":  "address",
                           "internalType":  "address payable"
                       },
                       {
                           "name":  "_feePercentage",
                           "type":  "uint256",
                           "internalType":  "uint256"
                       },
                       {
                           "name":  "_duration",
                           "type":  "uint256",
                           "internalType":  "uint256"
                       }
                   ],
        "stateMutability":  "payable"
    },
    {
        "name":  "ReentrancyGuardReentrantCall",
        "type":  "error",
        "inputs":  [

                   ]
    },
    {
        "name":  "Deposited",
        "type":  "event",
        "inputs":  [
                       {
                           "name":  "buyer",
                           "type":  "address",
                           "indexed":  true,
                           "internalType":  "address"
                       },
                       {
                           "name":  "amount",
                           "type":  "uint256",
                           "indexed":  false,
                           "internalType":  "uint256"
                       }
                   ],
        "anonymous":  false
    },
    {
        "name":  "DisputeRaised",
        "type":  "event",
        "inputs":  [
                       {
                           "name":  "raisedBy",
                           "type":  "address",
                           "indexed":  true,
                           "internalType":  "address"
                       }
                   ],
        "anonymous":  false
    },
    {
        "name":  "DisputeResolved",
        "type":  "event",
        "inputs":  [
                       {
                           "name":  "arbiter",
                           "type":  "address",
                           "indexed":  true,
                           "internalType":  "address"
                       },
                       {
                           "name":  "sellerWins",
                           "type":  "bool",
                           "indexed":  false,
                           "internalType":  "bool"
                       },
                       {
                           "name":  "payout",
                           "type":  "uint256",
                           "indexed":  false,
                           "internalType":  "uint256"
                       }
                   ],
        "anonymous":  false
    },
    {
        "name":  "PaymentReleased",
        "type":  "event",
        "inputs":  [
                       {
                           "name":  "seller",
                           "type":  "address",
                           "indexed":  true,
                           "internalType":  "address"
                       },
                       {
                           "name":  "sellerAmount",
                           "type":  "uint256",
                           "indexed":  false,
                           "internalType":  "uint256"
                       },
                       {
                           "name":  "fee",
                           "type":  "uint256",
                           "indexed":  false,
                           "internalType":  "uint256"
                       }
                   ],
        "anonymous":  false
    },
    {
        "name":  "Refunded",
        "type":  "event",
        "inputs":  [
                       {
                           "name":  "buyer",
                           "type":  "address",
                           "indexed":  true,
                           "internalType":  "address"
                       },
                       {
                           "name":  "amount",
                           "type":  "uint256",
                           "indexed":  false,
                           "internalType":  "uint256"
                       }
                   ],
        "anonymous":  false
    },
    {
        "name":  "FEE_DENOMINATOR",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "uint256",
                            "internalType":  "uint256"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "MAX_FEE",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "uint256",
                            "internalType":  "uint256"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "amount",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "uint256",
                            "internalType":  "uint256"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "arbiter",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "address",
                            "internalType":  "address"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "buyer",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "address",
                            "internalType":  "address"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "deadline",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "uint256",
                            "internalType":  "uint256"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "feePercentage",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "uint256",
                            "internalType":  "uint256"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "feeRecipient",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "address",
                            "internalType":  "address payable"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "getBalance",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "uint256",
                            "internalType":  "uint256"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "raiseDispute",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [

                    ],
        "stateMutability":  "nonpayable"
    },
    {
        "name":  "releaseFunds",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [

                    ],
        "stateMutability":  "nonpayable"
    },
    {
        "name":  "requestRefund",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [

                    ],
        "stateMutability":  "nonpayable"
    },
    {
        "name":  "resolveDispute",
        "type":  "function",
        "inputs":  [
                       {
                           "name":  "sellerWins",
                           "type":  "bool",
                           "internalType":  "bool"
                       }
                   ],
        "outputs":  [

                    ],
        "stateMutability":  "nonpayable"
    },
    {
        "name":  "seller",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "address",
                            "internalType":  "address payable"
                        }
                    ],
        "stateMutability":  "view"
    },
    {
        "name":  "state",
        "type":  "function",
        "inputs":  [

                   ],
        "outputs":  [
                        {
                            "name":  "",
                            "type":  "uint8",
                            "internalType":  "enum Escrow.State"
                        }
                    ],
        "stateMutability":  "view"
    }
] as const;


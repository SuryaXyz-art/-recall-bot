import { ethers, Wallet } from "ethers";
import { Connection, Keypair } from "@solana/web3.js";

type EvmChain = "ethereum" | "sepolia" | "base" | "arbitrum" | "polygon";

export function getEvmWallet(chain: EvmChain) {
  const envKey = {
    ethereum: "EVM_PK_ETHEREUM",
    sepolia: "EVM_PK_SEPOLIA",
    base: "EVM_PK_BASE",
    arbitrum: "EVM_PK_ARBITRUM",
    polygon: "EVM_PK_POLYGON",
  }[chain];

  const rpcEnv = {
    ethereum: "EVM_RPC_ETHEREUM",
    sepolia: "EVM_RPC_SEPOLIA",
    base: "EVM_RPC_BASE",
    arbitrum: "EVM_RPC_ARBITRUM",
    polygon: "EVM_RPC_POLYGON",
  }[chain];

  const privateKey = process.env[envKey as string];
  const rpcUrl = process.env[rpcEnv as string];

  if (!privateKey || !rpcUrl) {
    throw new Error(`Missing ${envKey} or ${rpcEnv} in environment`);
  }

  const provider = new ethers.JsonRpcProvider(rpcUrl);
  const wallet = new Wallet(privateKey, provider);
  return { wallet, provider };
}

export function getSolanaWallet() {
  const secret = process.env["SOLANA_SECRET_BASE58"];
  const rpcUrl = process.env["SOLANA_RPC_URL"];

  if (!secret || !rpcUrl) {
    throw new Error("Missing SOLANA_SECRET_BASE58 or SOLANA_RPC_URL in environment");
  }

  const secretBytes = Uint8Array.from(secret.split(",").map((v) => Number(v.trim())));
  const keypair = Keypair.fromSecretKey(secretBytes);
  const connection = new Connection(rpcUrl, "confirmed");
  return { keypair, connection };
}



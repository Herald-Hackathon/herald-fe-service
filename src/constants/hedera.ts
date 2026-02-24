import {
  HederaChainDefinition,
  hederaNamespace,
} from "@hashgraph/hedera-wallet-connect";

export const HEDERA_MAINNET_CHAIN_ID = 295;
export const HEDERA_TESTNET_CHAIN_ID = 296;

const isMainnet = import.meta.env.VITE_HEDERA_NETWORK === "mainnet";

export const HEDERA_EVM_NETWORKS = isMainnet
  ? [HederaChainDefinition.EVM.Mainnet]
  : [HederaChainDefinition.EVM.Testnet];

export const ALL_HEDERA_NETWORKS = [...HEDERA_EVM_NETWORKS];

export { hederaNamespace };

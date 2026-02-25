import { createAppKit } from "@reown/appkit/react";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import type { AppKitNetwork } from "@reown/appkit/networks";
import { ALL_HEDERA_NETWORKS } from "@/constants/hedera";
import { EthersAdapter } from "@reown/appkit-adapter-ethers";
import {
	HederaAdapter,
	HederaProvider,
} from "@hashgraph/hedera-wallet-connect";
import type UniversalProvider from "@walletconnect/universal-provider";

const projectId = import.meta.env.VITE_REOWN_PROJECT_ID;

if (!projectId) {
	throw new Error(
		"VITE_REOWN_PROJECT_ID is required. Get one at https://cloud.reown.com",
	);
}

const metadata = {
	name: "Herald AI",
	description: "Hedera Leveraged Trading Platform",
	url: window.location.origin,
	icons: [`${window.location.origin}/favicon.png`],
};

const hederaAdapter = new HederaAdapter({
	networks: ALL_HEDERA_NETWORKS,
	projectId,
	namespace: "eip155",
});

const etherAdapter = new EthersAdapter();

const universalProvider = (await HederaProvider.init({
	projectId,
	metadata,
})) as unknown as UniversalProvider;

// WagmiAdapter: handles MetaMask browser extension (injected/EIP-6963) + WalletConnect for EVM
const wagmiAdapter = new WagmiAdapter({
	networks: ALL_HEDERA_NETWORKS as [AppKitNetwork, ...AppKitNetwork[]],
	projectId,
});

export const wagmiConfig = wagmiAdapter.wagmiConfig;

export function initAppKit() {
	createAppKit({
		adapters: [etherAdapter, hederaAdapter, wagmiAdapter],
		//@ts-expect-error expected type error
		universalProvider,
		projectId,
		metadata,
		networks: ALL_HEDERA_NETWORKS as [AppKitNetwork, ...AppKitNetwork[]],
		themeMode: "dark",
		features: {
			analytics: false,
		},
		includeWalletIds: [
			"c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96", // MetaMask ID
			"a29498d225fa4b13468ff4d6cf4ae0ea4adcbd95f07ce8a843a1dee10b632f3f", // HashPack ID
		],
		enableNetworkSwitch: false,
	});
}

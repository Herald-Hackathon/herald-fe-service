import { createAppKit } from "@reown/appkit/react";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { hederaTestnet, hedera } from "@reown/appkit/networks";
import { http } from "viem";

const projectId = import.meta.env.VITE_REOWN_PROJECT_ID;

const isMainnet = import.meta.env.VITE_HEDERA_NETWORK === "mainnet";

const network = isMainnet ? hedera : hederaTestnet;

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

const wagmiAdapter = new WagmiAdapter({
	networks: [network],
	projectId,
	transports: {
		[hederaTestnet.id]: http(
			"https://empty-cold-pallet.hedera-testnet.quiknode.pro/35b7c65dfac0c47285f41f05fcc1cfb8943c77b3/",
		),
	}
});

export const wagmiConfig = wagmiAdapter.wagmiConfig;

export function initAppKit() {
	createAppKit({
		adapters: [wagmiAdapter],
		projectId,
		metadata,
		networks: [network],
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

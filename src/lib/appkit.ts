import { createAppKit } from "@reown/appkit/react";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import type { AppKitNetwork } from "@reown/appkit/networks";
import { ALL_HEDERA_NETWORKS } from "@/constants/hedera";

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

// WagmiAdapter: handles MetaMask browser extension (injected/EIP-6963) + WalletConnect for EVM
const wagmiAdapter = new WagmiAdapter({
  networks: ALL_HEDERA_NETWORKS as [AppKitNetwork, ...AppKitNetwork[]],
  projectId,
});

export const wagmiConfig = wagmiAdapter.wagmiConfig;

export function initAppKit() {
  createAppKit({
    adapters: [wagmiAdapter],
    projectId,
    metadata,
    networks: ALL_HEDERA_NETWORKS as [AppKitNetwork, ...AppKitNetwork[]],
    themeMode: "dark",
    features: {
      analytics: false,
    },
  });
}

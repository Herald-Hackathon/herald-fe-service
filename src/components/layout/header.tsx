import { RotateCcw, Wallet } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { Link } from "react-router";
import { RESET_LAYOUT_EVENT } from "@/pages/home";
import WalletDropdown from "./WalletDropdown";

function resetDashboardLayout() {
	window.dispatchEvent(new CustomEvent(RESET_LAYOUT_EVENT));
}

export default function Header() {
	const { isConnected, connect } = useWallet();

	return (
		<header className="flex sticky top-0 z-50 items-center justify-between gap-4 px-4 py-2 border-b border-(--border) bg-(--bg-secondary)">
			<div className="flex items-center gap-3">
				<div className="flex items-center gap-2">
					<Link to="/">
						<img src="/images/logo.png" alt="Herald" className="h-8" />
					</Link>
				</div>
			</div>

			<div className="flex items-center gap-2">
				<button
					type="button"
					onClick={resetDashboardLayout}
					className="p-2 rounded-lg text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-tertiary) transition-colors cursor-pointer"
					title="Reset layout"
				>
					<RotateCcw size={16} />
				</button>
				{isConnected ? (
					<WalletDropdown />
				) : (
					<button
						type="button"
						onClick={connect}
						className="flex items-center gap-2 px-4 py-2 rounded-lg bg-(--bg-tertiary) border border-(--border) text-sm text-(--text-primary) hover:border-(--accent) transition-colors cursor-pointer"
					>
						<Wallet size={16} />
						Connect Wallet
					</button>
				)}
			</div>
		</header>
	);
}

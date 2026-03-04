import { RotateCcw, Wallet } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { Link } from "react-router";
import { RESET_LAYOUT_EVENT } from "@/pages/home";

function resetDashboardLayout() {
	window.dispatchEvent(new CustomEvent(RESET_LAYOUT_EVENT));
}

export default function Header() {
	const { isConnected, displayAddress, connect, openAccount } = useWallet();

	return (
		<header className="flex items-center justify-between gap-4 px-4 py-2 border-b border-(--border) bg-(--bg-secondary)">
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
				<button
					type="button"
					onClick={isConnected ? openAccount : connect}
					className="flex items-center gap-2 px-4 py-2 rounded-lg bg-(--bg-tertiary) border border-(--border) text-sm text-(--text-primary) hover:border-(--accent) transition-colors cursor-pointer"
				>
					<Wallet size={16} />
					{isConnected ? displayAddress : "Connect Wallet"}
				</button>
			</div>
		</header>
	);
}

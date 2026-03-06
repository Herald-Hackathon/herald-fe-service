import { motion } from "framer-motion";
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
		<header className="flex sticky top-0 z-50 items-center justify-between gap-4 px-4 py-2 border-b border-[rgba(0,176,124,0.1)] bg-(--bg-secondary) shadow-[0_1px_15px_rgba(0,176,124,0.04)]">
			<div className="flex items-center gap-3">
				<Link to="/">
					<motion.img
						src="/images/logo.png"
						alt="Herald"
						className="h-8"
						whileHover={{ scale: 1.05 }}
						transition={{ type: "spring", stiffness: 400, damping: 17 }}
					/>
				</Link>
			</div>

			<div className="flex items-center gap-2">
				<motion.button
					type="button"
					onClick={resetDashboardLayout}
					whileHover={{ scale: 1.1, rotate: -90 }}
					whileTap={{ scale: 0.9 }}
					transition={{ type: "spring", stiffness: 400, damping: 17 }}
					className="p-2 rounded-lg text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-tertiary) transition-colors cursor-pointer"
					title="Reset layout"
				>
					<RotateCcw size={16} />
				</motion.button>
				{isConnected ? (
					<WalletDropdown />
				) : (
					<motion.button
						type="button"
						onClick={connect}
						whileHover={{ scale: 1.03 }}
						whileTap={{ scale: 0.97 }}
						className="flex items-center gap-2 px-4 py-2 rounded-lg bg-(--bg-tertiary) border border-(--border) text-sm font-medium text-(--text-primary) hover:border-[rgba(0,176,124,0.3)] hover:shadow-[0_0_15px_rgba(0,176,124,0.12)] transition-all cursor-pointer"
					>
						<Wallet size={16} />
						Connect Wallet
					</motion.button>
				)}
			</div>
		</header>
	);
}

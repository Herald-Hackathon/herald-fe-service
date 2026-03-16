import { motion } from "framer-motion";
import { Moon, RotateCcw, Sun, Wallet } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { Link } from "react-router";
import { RESET_LAYOUT_EVENT } from "@/pages/home";
import WalletDropdown from "./WalletDropdown";
import { useUiStore } from "@/stores/uiStore";
import { ROUTES } from "@/configs";

function resetDashboardLayout() {
	window.dispatchEvent(new CustomEvent(RESET_LAYOUT_EVENT));
}

export default function Header() {
	const { isConnected, connect } = useWallet();
	const { theme, toggleTheme } = useUiStore();

	return (
		<header className="flex sticky top-0 z-50 items-center justify-between gap-4 px-4 py-2 border-b border-(--border) bg-(--bg-secondary) shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
			<div className="flex items-center gap-3">
				<Link to={ROUTES.LANDING}>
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
					onClick={toggleTheme}
					whileHover={{ scale: 1.1 }}
					whileTap={{ scale: 0.9 }}
					transition={{ type: "spring", stiffness: 400, damping: 17 }}
					className="p-2 rounded-lg text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-tertiary) transition-colors cursor-pointer"
					title={
						theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
					}
				>
					{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
				</motion.button>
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
						className="flex items-center gap-2 px-4 py-2 rounded-lg bg-(--bg-tertiary) border border-(--border) text-sm font-medium text-(--text-primary) hover:border-(--hover-border) hover:shadow-(--hover-shadow) transition-all cursor-pointer"
					>
						<Wallet size={16} />
						Connect Wallet
					</motion.button>
				)}
			</div>
		</header>
	);
}

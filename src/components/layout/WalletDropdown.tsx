import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, LogOut, Wallet } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { TOKENS } from "@/constants/tokens";
import { useAccount, useBalance } from "wagmi";
import { toast } from "sonner";
import { formatUnits } from "viem";
import { useGetAccountInfoHedera } from "@/services/api";
import { prettyNumber } from "@/utils/format";

export default function WalletDropdown() {
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	const { isConnected, address, displayAddress, disconnect } = useWallet();
	const { connector } = useAccount();

	const { data: hbarBalance } = useBalance({
		address: address as `0x${string}`,
	});

	const { data: usdcBalance } = useBalance({
		address: address as `0x${string}`,
		token: TOKENS.USDC.address as `0x${string}`,
	});

	const { data: accountInfo } = useGetAccountInfoHedera(
		address as `0x${string}`,
		isConnected && !!address,
	);

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		}

		if (isOpen) {
			document.addEventListener("mousedown", handleClickOutside);
			return () => {
				document.removeEventListener("mousedown", handleClickOutside);
			};
		}
	}, [isOpen]);

	const copyToClipboard = async (text: string, label: string) => {
		try {
			await navigator.clipboard.writeText(text);
			toast.success(`${label} copied to clipboard`);
		} catch (err) {
			console.error("Failed to copy:", err);
			toast.error("Failed to copy");
		}
	};

	const handleDisconnect = () => {
		disconnect();
		setIsOpen(false);
	};

	if (!isConnected) return null;

	return (
		<div className="relative" ref={dropdownRef}>
			<motion.button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				whileHover={{ scale: 1.03 }}
				whileTap={{ scale: 0.97 }}
				className="flex items-center gap-2 px-4 py-2 rounded-lg bg-(--bg-tertiary) border border-(--border) text-sm text-(--text-primary) hover:border-[rgba(0,176,124,0.3)] hover:shadow-[0_0_12px_rgba(0,176,124,0.08)] transition-all cursor-pointer"
			>
				{connector?.icon ? (
					<img src={connector.icon} alt={connector.name} className="size-4" />
				) : (
					<Wallet size={16} />
				)}
				{displayAddress}
			</motion.button>

			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ opacity: 0, y: -8, scale: 0.96 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -8, scale: 0.96 }}
						transition={{ duration: 0.15, ease: "easeOut" }}
						className="absolute right-0 mt-2 w-64 bg-(--bg-secondary) border border-[rgba(0,176,124,0.15)] rounded-lg shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_15px_rgba(0,176,124,0.06)] z-50 py-1 overflow-hidden"
					>
						{/* Wallet Balances */}
						<div className="px-3 py-3 border-b border-(--border)">
							<div className="text-xs text-(--text-secondary) mb-2.5 uppercase tracking-wider">
								Balances
							</div>
							<div className="space-y-2.5">
								<div className="flex justify-between items-center">
									<div className="flex items-center gap-2">
										<img
											src={TOKENS.HBAR.logoUrl}
											alt="HBAR"
											className="size-5"
										/>
										<span className="text-sm text-(--text-primary) font-medium">
											HBAR
										</span>
									</div>
									<span className="text-sm font-semibold text-(--text-primary)">
										{hbarBalance
											? prettyNumber(
													Number(
														formatUnits(hbarBalance.value, hbarBalance.decimals),
													),
												)
											: "0.000"}
									</span>
								</div>
								<div className="flex justify-between items-center">
									<div className="flex items-center gap-2">
										<img
											src={TOKENS.USDC.logoUrl}
											alt="USDC"
											className="size-5"
										/>
										<span className="text-sm text-(--text-primary) font-medium">
											USDC
										</span>
									</div>
									<span className="text-sm font-semibold text-(--text-primary)">
										{usdcBalance
											? prettyNumber(
													Number(
														formatUnits(usdcBalance.value, usdcBalance.decimals),
													),
												)
											: "0.000"}
									</span>
								</div>
							</div>
						</div>

						{/* Account ID */}
						{accountInfo?.account && (
							<>
								<div className="px-3 py-1.5 text-xs text-(--text-secondary) uppercase tracking-wider">
									Account ID
								</div>
								<button
									type="button"
									onClick={() =>
										copyToClipboard(accountInfo.account, "Account ID")
									}
									className="w-full px-3 py-2 text-left text-sm text-(--text-primary) hover:bg-(--bg-tertiary) transition-all cursor-pointer flex items-center justify-between gap-2"
									title="Click to copy"
								>
									<span className="font-mono">{accountInfo.account}</span>
									<Copy size={14} className="text-(--text-secondary)" />
								</button>
							</>
						)}

						{/* EVM Address */}
						<div className="px-3 py-1.5 text-xs text-(--text-secondary) border-t border-(--border) uppercase tracking-wider">
							EVM Address
						</div>
						<button
							type="button"
							onClick={() => copyToClipboard(address || "", "EVM Address")}
							className="w-full px-3 py-2 text-left text-sm text-(--text-primary) hover:bg-(--bg-tertiary) transition-all cursor-pointer flex items-center justify-between gap-2"
							title="Click to copy"
						>
							<span className="font-mono">{displayAddress}</span>
							<Copy size={14} className="text-(--text-secondary)" />
						</button>

						{/* Disconnect Button */}
						<div className="border-t border-(--border)">
							<button
								type="button"
								onClick={handleDisconnect}
								className="w-full flex items-center font-medium gap-2 px-3 py-2.5 text-left text-sm text-(--red) hover:bg-(--red-dim) transition-all cursor-pointer"
							>
								<LogOut size={16} />
								Disconnect
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useBalance } from "wagmi";
import { formatUnits } from "viem";
import { DEPOSIT_TOKENS } from "@/constants";
import { useWallet } from "@/hooks/useWallet";
import type { Token } from "@/types";
import { cn } from "@/utils/cn";
import { prettyNumber } from "@/utils/format";

interface DepositTokenSelectProps {
	value: Token;
	onChange: (token: Token) => void;
}

export default function DepositTokenSelect({
	value,
	onChange,
}: DepositTokenSelectProps) {
	const { address } = useWallet();
	const [isOpen, setIsOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	return (
		<div className="space-y-1.5">
			<span className="text-xs text-(--text-secondary) uppercase tracking-wider">
				Deposit Token
			</span>
			<div ref={ref} className="relative">
				<button
					type="button"
					onClick={() => setIsOpen(!isOpen)}
					className={cn(
						"flex items-center justify-between gap-2 w-full rounded-lg border border-(--border) bg-(--bg-primary) px-3 py-2 text-sm cursor-pointer",
						"hover:border-[rgba(0,176,124,0.3)] hover:shadow-[0_0_12px_rgba(0,176,124,0.08)] transition-all duration-200",
						isOpen &&
							"border-[rgba(0,176,124,0.4)] shadow-[0_0_15px_rgba(0,176,124,0.12)]",
					)}
				>
					<span className="text-(--text-primary) font-medium">
						{value.symbol}
					</span>
					<motion.div
						animate={{ rotate: isOpen ? 180 : 0 }}
						transition={{ duration: 0.2 }}
					>
						<ChevronDown size={16} className="text-(--text-secondary)" />
					</motion.div>
				</button>

				<AnimatePresence>
					{isOpen && (
						<motion.div
							initial={{ opacity: 0, y: -8, scale: 0.96 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: -8, scale: 0.96 }}
							transition={{ duration: 0.15, ease: "easeOut" }}
							className="absolute z-50 mt-1 w-full rounded-lg border border-[rgba(0,176,124,0.15)] bg-(--bg-secondary) py-1 shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_15px_rgba(0,176,124,0.06)] overflow-hidden"
						>
							{DEPOSIT_TOKENS.map((token) => (
								<TokenOption
									key={token.symbol}
									token={token}
									address={address}
									isSelected={token.symbol === value.symbol}
									onClick={() => {
										onChange(token);
										setIsOpen(false);
									}}
								/>
							))}
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
}

interface TokenOptionProps {
	token: Token;
	address: string | undefined;
	isSelected: boolean;
	onClick: () => void;
}

function TokenOption({
	token,
	address,
	isSelected,
	onClick,
}: TokenOptionProps) {
	const { data: balance } = useBalance({
		address: address as `0x${string}`,
		token:
			token.symbol === "HBAR" ? undefined : (token.address as `0x${string}`),
	});

	const displayBalance = balance
		? `${prettyNumber(Number(formatUnits(balance.value, balance.decimals)))}`
		: "0.000";

	return (
		<button
			type="button"
			onClick={onClick}
			className={cn(
				"w-full px-3 py-2.5 text-left text-sm transition-all duration-150 cursor-pointer",
				"hover:bg-(--bg-tertiary)",
				isSelected && "bg-(--bg-tertiary)",
			)}
		>
			<div
				className={cn(
					"font-medium",
					isSelected ? "text-(--green)" : "text-(--text-primary)",
				)}
			>
				{token.symbol}
			</div>
			<div className="text-xs mt-0.5">
				<span className="text-(--text-secondary)">Balance: </span>
				<span className="text-(--green) font-medium">{displayBalance}</span>{" "}
				<span className="text-(--text-secondary)">{token.symbol}</span>
			</div>
		</button>
	);
}

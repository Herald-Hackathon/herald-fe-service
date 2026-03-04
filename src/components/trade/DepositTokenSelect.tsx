import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
		<div className="space-y-1">
			<span className="text-xs text-(--text-secondary)">Deposit Token</span>
			<div ref={ref} className="relative">
				<button
					type="button"
					onClick={() => setIsOpen(!isOpen)}
					className={cn(
						"flex items-center justify-between gap-2 w-full rounded-lg border border-(--border) bg-(--bg-primary) px-3 py-2 text-sm cursor-pointer",
						"hover:border-(--accent) transition-colors",
						isOpen && "border-(--accent)",
					)}
				>
					<span className="text-(--text-primary)">{value.symbol}</span>
					<ChevronDown
						size={16}
						className={cn(
							"text-(--text-secondary) transition-transform",
							isOpen && "rotate-180",
						)}
					/>
				</button>

				{isOpen && (
					<div className="absolute z-50 mt-1 w-full rounded-lg border border-(--border) bg-(--bg-secondary) py-1 shadow-lg">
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
					</div>
				)}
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
				"w-full px-3 py-2 text-left text-sm transition-colors cursor-pointer",
				"hover:bg-(--bg-tertiary)",
			)}
		>
			<div
				className={cn(
					"font-medium",
					isSelected ? "text-(--accent)" : "text-(--text-primary)",
				)}
			>
				{token.symbol}
			</div>
			<div className="text-xs mt-0.5">
				<span className="text-(--text-secondary)">Balance: </span>
				<span>
					<span className="text-(--green)">{displayBalance}</span>{" "}
					{token.symbol}
				</span>
			</div>
		</button>
	);
}

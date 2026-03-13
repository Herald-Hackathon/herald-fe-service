import Slider from "@/components/ui/Slider";
import { LEVERAGE_MIN, LEVERAGE_STEP } from "@/constants";
import { useGetMaxLeverageForAmount } from "@/hooks/useGetMaxLeverage";
import type { TradeDirection } from "@/types";
import { generateSliderMarks } from "@/utils/common";
import { cn } from "@/utils/cn";
import { Info, Pencil } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

interface LeverageSliderProps {
	value: number;
	onChange: (value: number) => void;
	depositAmount: string;
	direction: TradeDirection;
	isUSDCMargin: boolean;
}

export default function LeverageSlider({
	value,
	onChange,
	depositAmount,
	direction,
	isUSDCMargin,
}: LeverageSliderProps) {
	const [isEditing, setIsEditing] = useState(false);
	const [inputValue, setInputValue] = useState("");
	const inputRef = useRef<HTMLInputElement>(null);
	const { maxLeverage, hasAmount } = useGetMaxLeverageForAmount(
		depositAmount,
		direction,
		isUSDCMargin,
	);

	const effectiveMax = hasAmount
		? Math.max(maxLeverage, LEVERAGE_MIN)
		: LEVERAGE_MIN;

	useEffect(() => {
		if (value > effectiveMax) onChange(effectiveMax);
		else if (value < LEVERAGE_MIN) onChange(LEVERAGE_MIN);
	}, [effectiveMax, value, onChange]);

	const presets = useMemo<number[]>(() => {
		return generateSliderMarks(LEVERAGE_MIN, effectiveMax, LEVERAGE_STEP);
	}, [effectiveMax]);

	const startEditing = () => {
		setInputValue(String(value));
		setIsEditing(true);
		requestAnimationFrame(() => inputRef.current?.select());
	};

	const commitValue = () => {
		const parsed = Number.parseFloat(inputValue);
		if (!Number.isNaN(parsed)) {
			const clamped = Math.max(LEVERAGE_MIN, Math.min(maxLeverage, parsed));
			const snapped = parseFloat(
				(Math.round(clamped / LEVERAGE_STEP) * LEVERAGE_STEP).toFixed(2),
			);
			onChange(snapped);
		}
		setIsEditing(false);
	};

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "Enter") commitValue();
		if (e.key === "Escape") setIsEditing(false);
	};

	return (
		<div className="space-y-1.5">
			<div className="flex items-center justify-between">
				<span className="flex items-center gap-1 text-xs text-(--text-secondary) uppercase tracking-wider">
					Leverage
					<span className="relative group/tip">
						<Info className="size-3 opacity-50 cursor-help" />
						<span className="absolute bottom-full left-0 mb-1.5 px-2 py-1 text-[10px] normal-case tracking-normal rounded bg-(--bg-primary) border border-(--border) text-(--text-primary) whitespace-nowrap opacity-0 pointer-events-none group-hover/tip:opacity-100 transition-opacity z-50">
							Multiplier applied to your deposit amount
						</span>
					</span>
				</span>
				{isEditing ? (
					<div className="flex items-center gap-0.5">
						<input
							ref={inputRef}
							type="number"
							value={inputValue}
							onChange={(e) => setInputValue(e.target.value)}
							onBlur={commitValue}
							onKeyDown={handleKeyDown}
							min={LEVERAGE_MIN}
							max={maxLeverage}
							step={LEVERAGE_STEP}
							className={cn(
								"w-14 text-right text-sm font-bold bg-transparent outline-none border-b",
								direction === "long"
									? "text-(--green) border-(--green)"
									: "text-(--red) border-(--red)",
							)}
						/>
						<span
							className={cn(
								"text-sm font-bold",
								direction === "long" ? "text-(--green)" : "text-(--red)",
							)}
						>
							x
						</span>
					</div>
				) : (
					<button
						type="button"
						onClick={startEditing}
						className={cn(
							"group flex items-center gap-0.5 text-sm font-bold cursor-text transition-all",
							"border-b border-dashed border-transparent hover:border-current",
							direction === "long" ? "text-(--green)" : "text-(--red)",
						)}
					>
						{value}x
						<Pencil className="size-2.5 opacity-0 group-hover:opacity-50 transition-opacity" />
					</button>
				)}
			</div>
			<Slider
				value={value}
				min={LEVERAGE_MIN}
				max={effectiveMax}
				step={LEVERAGE_STEP}
				onChange={onChange}
				presets={presets}
				color={direction === "long" ? "green" : "red"}
			/>
		</div>
	);
}

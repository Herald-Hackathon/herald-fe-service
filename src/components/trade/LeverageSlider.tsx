import Slider from "@/components/ui/Slider";
import { LEVERAGE_MIN, LEVERAGE_STEP } from "@/constants";
import { useGetMaxLeverage } from "@/hooks/useGetMaxLeverage";
import type { TradeDirection } from "@/types";
import { generateSliderMarks } from "@/utils/common";
import { useEffect, useMemo } from "react";

interface LeverageSliderProps {
	value: number;
	onChange: (value: number) => void;
	direction: TradeDirection;
	isUSDCMargin: boolean;
}

export default function LeverageSlider({
	value,
	onChange,
	direction,
	isUSDCMargin,
}: LeverageSliderProps) {
	const { maxLeverage } = useGetMaxLeverage(direction, isUSDCMargin);

	useEffect(() => {
		if (value > maxLeverage) onChange(maxLeverage);
		else if (value < LEVERAGE_MIN) onChange(LEVERAGE_MIN);
	}, [maxLeverage, value, onChange]);

	const presets = useMemo<number[]>(() => {
		return generateSliderMarks(LEVERAGE_MIN, maxLeverage, LEVERAGE_STEP);
	}, [maxLeverage]);

	return (
		<div className="space-y-1">
			<div className="flex items-center justify-between">
				<span className="text-xs text-(--text-secondary)">Leverage</span>
				<span className="text-sm font-semibold text-(--text-primary)">
					{value}x
				</span>
			</div>
			<Slider
				value={value}
				min={LEVERAGE_MIN}
				max={maxLeverage}
				step={LEVERAGE_STEP}
				onChange={onChange}
				presets={presets}
				color={direction === "long" ? "green" : "red"}
			/>
		</div>
	);
}

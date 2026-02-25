import Slider from "@/components/ui/Slider";
import {
	LEVERAGE_MIN,
	LEVERAGE_STEP,
	TOKEN_TO_TOKEN_RESERVE,
} from "@/constants";
import { useGetAllReserve } from "@/services/api/endpoints/reserve";
import type { Token, TradeDirection } from "@/types";
import { generateSliderMarks } from "@/utils/common";
import { useMemo } from "react";

interface LeverageSliderProps {
	value: number;
	depositToken: Token;
	onChange: (value: number) => void;
	direction: TradeDirection;
}

export default function LeverageSlider({
	value,
	depositToken,
	onChange,
	direction,
}: LeverageSliderProps) {
	const { data } = useGetAllReserve();

	const maxLeverage = useMemo<number>(() => {
		if (!data || !data?.reserves || data.reserves.length === 0) {
			return 1;
		}

		let maxLeverage = 1;

		const reserve = data.reserves.find(
			(reserve) =>
				reserve.symbol === TOKEN_TO_TOKEN_RESERVE[depositToken.symbol],
		);

		if (reserve) {
			maxLeverage = reserve.max_leverage;
		}

		return Math.floor(maxLeverage * 10) / 10;
	}, [depositToken, data]);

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

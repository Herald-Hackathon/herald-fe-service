import { useState } from "react";
import { TOKENS } from "@/constants";
import type { Token, TradeDirection } from "@/types";

export function useTradeForm() {
	const [depositToken, setDepositToken] = useState<Token>(TOKENS.USDC);
	const [depositAmount, setDepositAmount] = useState("");
	const [leverage, setLeverage] = useState(1.01);
	const [direction, setDirection] = useState<TradeDirection>("long");

	const amount = Number.parseFloat(depositAmount) || 0;
	const isValid = amount > 0 && leverage > 0;

	return {
		depositToken,
		setDepositToken,
		depositAmount,
		setDepositAmount,
		leverage,
		setLeverage,
		direction,
		setDirection,
		isValid,
	};
}

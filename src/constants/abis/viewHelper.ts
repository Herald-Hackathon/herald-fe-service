export const VIEW_HELPER_ABI = [
	{
		inputs: [
			{
				internalType: "address",
				name: "_lendingPool",
				type: "address",
			},
			{
				internalType: "address",
				name: "_addressesProvider",
				type: "address",
			},
			{
				internalType: "address",
				name: "_saucerSwapRouter",
				type: "address",
			},
			{
				internalType: "address",
				name: "_whbar",
				type: "address",
			},
			{
				internalType: "address",
				name: "_usdc",
				type: "address",
			},
		],
		stateMutability: "nonpayable",
		type: "constructor",
	},
	{
		inputs: [],
		name: "OraclePriceZero",
		type: "error",
	},
	{
		inputs: [],
		name: "addressesProvider",
		outputs: [
			{
				internalType: "address",
				name: "",
				type: "address",
			},
		],
		stateMutability: "view",
		type: "function",
	},
	{
		inputs: [
			{
				internalType: "uint256",
				name: "marginAmount",
				type: "uint256",
			},
			{
				internalType: "uint256",
				name: "leverageBps",
				type: "uint256",
			},
			{
				internalType: "bool",
				name: "isLong",
				type: "bool",
			},
			{
				internalType: "bool",
				name: "isUsdcMargin",
				type: "bool",
			},
		],
		name: "canOpenAtLeverage",
		outputs: [
			{
				internalType: "bool",
				name: "",
				type: "bool",
			},
		],
		stateMutability: "view",
		type: "function",
	},
	{
		inputs: [
			{
				internalType: "uint256",
				name: "leverageBps",
				type: "uint256",
			},
			{
				internalType: "bool",
				name: "isLong",
				type: "bool",
			},
			{
				internalType: "bool",
				name: "isUsdcMargin",
				type: "bool",
			},
		],
		name: "getMaxDepositForLeverage",
		outputs: [
			{
				internalType: "uint256",
				name: "maxDeposit",
				type: "uint256",
			},
		],
		stateMutability: "view",
		type: "function",
	},
	{
		inputs: [
			{
				internalType: "bool",
				name: "isLong",
				type: "bool",
			},
		],
		name: "getMaxLeverage",
		outputs: [
			{
				internalType: "uint256",
				name: "maxLeverageBps",
				type: "uint256",
			},
			{
				internalType: "uint256",
				name: "maxBorrowPerUnit",
				type: "uint256",
			},
			{
				internalType: "uint256",
				name: "swapCostPerUnit",
				type: "uint256",
			},
		],
		stateMutability: "view",
		type: "function",
	},
	{
		inputs: [
			{
				internalType: "bool",
				name: "isLong",
				type: "bool",
			},
			{
				internalType: "bool",
				name: "isUsdcMargin",
				type: "bool",
			},
		],
		name: "getMaxLeverage",
		outputs: [
			{
				internalType: "uint256",
				name: "maxLeverageBps",
				type: "uint256",
			},
			{
				internalType: "uint256",
				name: "maxBorrowPerUnit",
				type: "uint256",
			},
			{
				internalType: "uint256",
				name: "swapCostPerUnit",
				type: "uint256",
			},
		],
		stateMutability: "view",
		type: "function",
	},
	{
		inputs: [
			{
				internalType: "uint256",
				name: "marginAmount",
				type: "uint256",
			},
			{
				internalType: "bool",
				name: "isLong",
				type: "bool",
			},
			{
				internalType: "bool",
				name: "isUsdcMargin",
				type: "bool",
			},
		],
		name: "getMaxLeverageForAmount",
		outputs: [
			{
				internalType: "uint256",
				name: "maxLeverageBps",
				type: "uint256",
			},
		],
		stateMutability: "view",
		type: "function",
	},
	{
		inputs: [],
		name: "lendingPool",
		outputs: [
			{
				internalType: "address",
				name: "",
				type: "address",
			},
		],
		stateMutability: "view",
		type: "function",
	},
	{
		inputs: [],
		name: "saucerSwapRouter",
		outputs: [
			{
				internalType: "address",
				name: "",
				type: "address",
			},
		],
		stateMutability: "view",
		type: "function",
	},
	{
		inputs: [],
		name: "usdc",
		outputs: [
			{
				internalType: "address",
				name: "",
				type: "address",
			},
		],
		stateMutability: "view",
		type: "function",
	},
	{
		inputs: [],
		name: "whbar",
		outputs: [
			{
				internalType: "address",
				name: "",
				type: "address",
			},
		],
		stateMutability: "view",
		type: "function",
	},
] as const;

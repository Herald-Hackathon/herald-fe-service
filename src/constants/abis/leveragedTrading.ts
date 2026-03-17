export const LEVERAGED_TRADING_ABI = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "target",
				"type": "address"
			}
		],
		"name": "AddressEmptyCode",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "implementation",
				"type": "address"
			}
		],
		"name": "ERC1967InvalidImplementation",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "ERC1967NonPayable",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "FailedCall",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "HTSAssociationFailed",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InsufficientMsgValue",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidFeeBps",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidInitialization",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "InvalidPositionId",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "LeverageExceedsClosable",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "LeverageTooLow",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NoFeesToWithdraw",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotInitializing",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NotLiquidator",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "NothingToClaim",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "OraclePriceZero",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "OwnableInvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "OwnableUnauthorizedAccount",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"name": "SafeERC20FailedOperation",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "TransferFromFailed",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "UUPSUnauthorizedCallContext",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "slot",
				"type": "bytes32"
			}
		],
		"name": "UUPSUnsupportedProxiableUUID",
		"type": "error"
	},
	{
		"inputs": [],
		"name": "ZeroDeposit",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "proxy",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "claimedToken",
				"type": "address"
			}
		],
		"name": "Claimed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "whbarAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "usdcAmount",
				"type": "uint256"
			}
		],
		"name": "FeesWithdrawn",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint64",
				"name": "version",
				"type": "uint64"
			}
		],
		"name": "Initialized",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "proxy",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "isLong",
				"type": "bool"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "claimableAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "feeAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "claimableToken",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "exitPrice",
				"type": "uint256"
			}
		],
		"name": "LiquidationPositionClosed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "oldLiquidator",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newLiquidator",
				"type": "address"
			}
		],
		"name": "LiquidatorUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "oldFeeBps",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "newFeeBps",
				"type": "uint256"
			}
		],
		"name": "PlatformFeeUpdated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "proxy",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "isLong",
				"type": "bool"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "collateralReturned",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "debtRepaid",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "int256",
				"name": "realizedProfitUsdc",
				"type": "int256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "entryPrice",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "exitPrice",
				"type": "uint256"
			}
		],
		"name": "PositionClosed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "proxy",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "isLong",
				"type": "bool"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "collateralAsset",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "depositToken",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "marginAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "totalCollateral",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "borrowedAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "entryPrice",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "leverageBps",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "realizedFeeUsdc",
				"type": "uint256"
			}
		],
		"name": "PositionOpened",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "user",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "proxy",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "ProxyCreated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "token",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "int32",
				"name": "responseCode",
				"type": "int32"
			}
		],
		"name": "TokenAssociated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "implementation",
				"type": "address"
			}
		],
		"name": "Upgraded",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "UPGRADE_INTERFACE_VERSION",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "accumulatedFeeUsdc",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "accumulatedFeeWhbar",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "addressesProvider",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "beacon",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "claim",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "claimAll",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "closePosition",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256[]",
				"name": "positionIds",
				"type": "uint256[]"
			}
		],
		"name": "closePositionDueToLiquidation",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"name": "emergencyWithdrawRouter",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"name": "emergencyWithdrawUser",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "getAccountHealth",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "totalCollateralETH",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "totalDebtETH",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "availableBorrowsETH",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "currentLiquidationThreshold",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "ltv",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "healthFactor",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			}
		],
		"name": "getClaimableAmount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "whbarAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "usdcAmount",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "getClaimableAmountForPosition",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "token",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "getEstimatedLiquidationPrice",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "getEstimatedProfit",
		"outputs": [
			{
				"internalType": "int256",
				"name": "profitUsdc",
				"type": "int256"
			},
			{
				"internalType": "uint256",
				"name": "currentPrice",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "entryPrice",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "leverageBps",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isLong",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "isUsdcMargin",
				"type": "bool"
			}
		],
		"name": "getMaxDepositForLeverage",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "maxDeposit",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bool",
				"name": "isLong",
				"type": "bool"
			}
		],
		"name": "getMaxLeverage",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "maxLeverageBps",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "maxBorrowPerUnit",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "swapCostPerUnit",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bool",
				"name": "isLong",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "isUsdcMargin",
				"type": "bool"
			}
		],
		"name": "getMaxLeverage",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "maxLeverageBps",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "maxBorrowPerUnit",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "swapCostPerUnit",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "marginAmount",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isLong",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "isUsdcMargin",
				"type": "bool"
			}
		],
		"name": "getMaxLeverageForAmount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "maxLeverageBps",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "getPosition",
		"outputs": [
			{
				"components": [
					{
						"internalType": "bool",
						"name": "isLong",
						"type": "bool"
					},
					{
						"internalType": "enum IPositionProxy.PositionStatus",
						"name": "status",
						"type": "uint8"
					},
					{
						"internalType": "uint256",
						"name": "collateralAmount",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "debtAmount",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "collateralAsset",
						"type": "address"
					},
					{
						"internalType": "address",
						"name": "debtAsset",
						"type": "address"
					},
					{
						"internalType": "uint256",
						"name": "openTimestamp",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "entryPrice",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "marginAmount",
						"type": "uint256"
					},
					{
						"internalType": "bool",
						"name": "isUsdcMargin",
						"type": "bool"
					},
					{
						"internalType": "uint256",
						"name": "realizedFeeUsdc",
						"type": "uint256"
					}
				],
				"internalType": "struct IPositionProxy.Position",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			}
		],
		"name": "getPositionCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "depositAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "leverageBps",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isLong",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "isUsdcMargin",
				"type": "bool"
			}
		],
		"name": "getPositionPreview",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "collateralAmount",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "debtAmount",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "entryPrice",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "liquidationPrice",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "positionSizeUsdc",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "collateralAsset",
						"type": "address"
					},
					{
						"internalType": "address",
						"name": "debtAsset",
						"type": "address"
					},
					{
						"internalType": "uint256",
						"name": "flashLoanFeeUsdc",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "swapFeeEstimateUsdc",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "platformFeeBps",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "platformFeeEstimateUsdc",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "borrowCostPerHourUsdc",
						"type": "uint256"
					}
				],
				"internalType": "struct LeveragedTradingRouter.PositionPreview",
				"name": "preview",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			}
		],
		"name": "getPositions",
		"outputs": [
			{
				"components": [
					{
						"internalType": "bool",
						"name": "isLong",
						"type": "bool"
					},
					{
						"internalType": "enum IPositionProxy.PositionStatus",
						"name": "status",
						"type": "uint8"
					},
					{
						"internalType": "uint256",
						"name": "collateralAmount",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "debtAmount",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "collateralAsset",
						"type": "address"
					},
					{
						"internalType": "address",
						"name": "debtAsset",
						"type": "address"
					},
					{
						"internalType": "uint256",
						"name": "openTimestamp",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "entryPrice",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "marginAmount",
						"type": "uint256"
					},
					{
						"internalType": "bool",
						"name": "isUsdcMargin",
						"type": "bool"
					},
					{
						"internalType": "uint256",
						"name": "realizedFeeUsdc",
						"type": "uint256"
					}
				],
				"internalType": "struct IPositionProxy.Position[]",
				"name": "",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "getUserProxy",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_beacon",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_addressesProvider",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_lendingPool",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_saucerSwapRouter",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_whbar",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_whbarDepositor",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_usdc",
				"type": "address"
			}
		],
		"name": "initialize",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "initialized",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_user",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"name": "isPositionLiquidated",
		"outputs": [
			{
				"internalType": "bool",
				"name": "isLiquidated",
				"type": "bool"
			},
			{
				"internalType": "uint256",
				"name": "actualCollateral",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "storedCollateral",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "actualDebt",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "storedDebt",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "lendingPool",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "liquidator",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "marginAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "leverageBps",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "realizedFeeUsdc",
				"type": "uint256"
			}
		],
		"name": "openLongWithHbar",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "usdcAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "leverageBps",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "realizedFeeUsdc",
				"type": "uint256"
			}
		],
		"name": "openLongWithUsdc",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "marginAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "leverageBps",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "realizedFeeUsdc",
				"type": "uint256"
			}
		],
		"name": "openShortWithHbar",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "marginAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "leverageBps",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "realizedFeeUsdc",
				"type": "uint256"
			}
		],
		"name": "openShortWithUsdc",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "positionId",
				"type": "uint256"
			}
		],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "platformFeeBps",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "proxiableUUID",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "saucerSwapRouter",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_beacon",
				"type": "address"
			}
		],
		"name": "setBeacon",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_liquidator",
				"type": "address"
			}
		],
		"name": "setLiquidator",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_feeBps",
				"type": "uint256"
			}
		],
		"name": "setPlatformFee",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newImplementation",
				"type": "address"
			},
			{
				"internalType": "bytes",
				"name": "data",
				"type": "bytes"
			}
		],
		"name": "upgradeToAndCall",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "usdc",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "userPositions",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "version",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "pure",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "whbar",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "whbarDepositor",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			}
		],
		"name": "withdrawFees",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"stateMutability": "payable",
		"type": "receive"
	}
];

import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseUnits } from "viem";
import { LEVERAGED_TRADING_ABI, LEVERAGED_TRADING_ADDRESS } from "@/constants";

export function useLeveragedTrading() {
  const {
    data: hash,
    writeContract,
    isPending,
    error,
    reset,
  } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const openLong = (marginAmount: number, leverageMultiplier: number) => {
    const marginAmountParsed = parseUnits(
      marginAmount.toString(),
      6, // USDC decimals
    );
    const leverageMultiplierParsed = BigInt(leverageMultiplier);

    writeContract({
      address: LEVERAGED_TRADING_ADDRESS,
      abi: LEVERAGED_TRADING_ABI,
      functionName: "openLong",
      args: [marginAmountParsed, leverageMultiplierParsed],
    });
  };

  const openShort = (marginAmount: number, leverageMultiplier: number) => {
    const marginAmountParsed = parseUnits(
      marginAmount.toString(),
      6, // USDC decimals
    );
    const leverageMultiplierParsed = BigInt(leverageMultiplier);

    writeContract({
      address: LEVERAGED_TRADING_ADDRESS,
      abi: LEVERAGED_TRADING_ABI,
      functionName: "openShort",
      args: [marginAmountParsed, leverageMultiplierParsed],
    });
  };

  return {
    openLong,
    openShort,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
    reset,
  };
}

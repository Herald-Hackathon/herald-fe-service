import { useQuery } from "@tanstack/react-query";
import { isMainnet } from "@/configs";
import { httpClient } from "../core/http-client";
import type { AccountInfoHedera } from "@/types/account";

const url = isMainnet
	? "https://mainnet.mirrornode.hedera.com/api/v1"
	: "https://testnet.mirrornode.hedera.com/api/v1";

async function getAccountInfoHedera(evmAddress: string | `0x${string}`) {
	return (
		await httpClient.get<AccountInfoHedera>(`/accounts/${evmAddress}`, {
			baseURL: url,
		})
	).data;
}

export function useGetAccountInfoHedera(
	evmAddress: string | `0x${string}`,
	enabled?: boolean,
) {
	return useQuery({
		queryKey: ["accountInfo", evmAddress],
		queryFn: () => getAccountInfoHedera(evmAddress),
		enabled,
	});
}

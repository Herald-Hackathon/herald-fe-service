import { useQuery } from "@tanstack/react-query";
import { get } from "../core/request";

export interface Position {
	id: number;
	position_id: string;
	user: string;
	is_long: boolean;
	status: string;
	collateral_asset: string;
	deposit_token?: string;
	margin_amount: string;
	leverage_amount: string;
	leverage_level: number;
	total_collateral: string;
	borrowed_amount: string;
	entry_price: string;
	realized_profit_usdc: string;
	realized_fee_usdc?: string;
	proxy_address: string;
	open_tx_hash: string;
	close_tx_hash?: string;
	created_at: string;
	updated_at: string;
	closed_at: string | null;
	exit_price?: string;
	collateral_returned?: string;
	debt_repaid?: string;
	claimable_amount?: string;
	claimable_token?: string;
}

export interface GetPositionsResponse {
	data: {
		items: Position[];
		pagination: {
			limit: number;
			page: number;
			total: number;
		};
	};
}

export function useGetPositions(user: string, status?: string[]) {
	return useQuery({
		queryKey: ["getPositions", user, status],
		queryFn: () =>
			get<GetPositionsResponse>("/public/positions", {
				params: {
					user: user.toLowerCase(),
					...(status && status.length > 0 && { status }),
				},
			}),
		enabled: !!user,
		staleTime: 0,
	});
}

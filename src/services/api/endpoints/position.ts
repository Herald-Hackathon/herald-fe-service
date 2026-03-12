import { useQuery } from "@tanstack/react-query";
import { get } from "../core/request";

export interface Position {
	borrowed_amount: number;
	closed_at: string | null;
	created_at: string;
	entry_price: number;
	is_long: boolean;
	leverage_amount: number;
	leverage_level: number;
	margin_amount: number;
	open_tx_hash: string;
	position_id: number;
	status: string;
	total_collateral: number;
	deposit_token: string;
	collateral_asset: string;
	updated_at: string;
	user: string;
	id: number;
	realized_profit_usdc: number;
	collateral_returned: number;
	debt_repaid: number;
	proxy_address: string;
	close_tx_hash: string;
	exit_price: string;
	claimable_amount: string;
	claimable_token: string;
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

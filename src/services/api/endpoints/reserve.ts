import { useQuery } from "@tanstack/react-query";
import { get } from "../core/request";
import type { ReserveOverview } from "@/types/reserve";

export interface GetAllReserveResponse {
	reserves: ReserveOverview[];
}

export function useGetAllReserve() {
	return useQuery({
		queryKey: ["getAllReserve"],
		queryFn: () => get<GetAllReserveResponse>("/public/reserves/overview"),
	});
}

export interface HeraldWsMessage<T = unknown> {
	event: string;
	data: T;
}

export type PositionUpdateType = "opened" | "closed" | "liquidated";

export interface PositionUpdatePayload {
	type: PositionUpdateType;
	position_id: string;
	user: string;
}
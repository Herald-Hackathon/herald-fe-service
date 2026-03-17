// ─── Error code → human-readable message map ────────────────────────────────

/**
 * Maps Hedera response/contract error codes to user-friendly messages.
 * Codes are returned by the node inside revert strings, e.g.:
 *   "execution reverted: CONTRACT_REVERT_EXECUTED, TOKEN_NOT_ASSOCIATED_TO_ACCOUNT"
 *
 * Add new entries here whenever a new code is encountered in production.
 */
const CONTRACT_ERROR_MESSAGES: Record<string, string> = {
	// ── Token / Association ───────────────────────────────────────────────────
	TOKEN_NOT_ASSOCIATED_TO_ACCOUNT: "Token not associated to your account",
	TOKEN_ALREADY_ASSOCIATED_TO_ACCOUNT: "Token already associated to account",
	TOKEN_NOT_ASSOCIATED_TO_FEE_COLLECTOR:
		"Token not associated to fee collector",
	ACCOUNT_KYC_NOT_GRANTED_FOR_TOKEN: "KYC not granted for this token",
	TOKEN_HAS_NO_KYC_KEY: "Token has no KYC key",
	TOKEN_IS_PAUSED: "Token is currently paused",
	TOKEN_WAS_DELETED: "Token has been deleted",
	TOKEN_NOT_FOUND: "Token not found",
	TOKENS_PER_ACCOUNT_LIMIT_EXCEEDED: "Too many token associations on account",

	// ── Balance / Allowance ───────────────────────────────────────────────────
	INSUFFICIENT_TOKEN_BALANCE: "Insufficient token balance",
	INSUFFICIENT_ACCOUNT_BALANCE: "Insufficient account balance",
	AMOUNT_EXCEEDS_ALLOWANCE: "Amount exceeds approved allowance",
	SPENDER_DOES_NOT_HAVE_ALLOWANCE: "No allowance granted to spender",
	ALLOWANCE_DOES_NOT_EXIST: "Allowance does not exist",
	NEGATIVE_ALLOWANCE_AMOUNT: "Allowance amount cannot be negative",

	// ── Account ───────────────────────────────────────────────────────────────
	INVALID_ACCOUNT_ID: "Invalid account",
	ACCOUNT_DELETED: "Account has been deleted",
	ACCOUNT_FROZEN_FOR_TOKEN: "Account is frozen for this token",
	ACCOUNT_IS_TREASURY: "Operation not allowed on treasury account",

	// ── Contract execution ────────────────────────────────────────────────────
	CONTRACT_REVERT_EXECUTED: "Contract reverted",
	CONTRACT_EXECUTION_EXCEPTION: "Contract execution error",
	LOCAL_CALL_MODIFICATION_EXCEPTION: "Read-only call attempted state change",
	INVALID_CONTRACT_ID: "Invalid contract",
	CONTRACT_DELETED: "Contract has been deleted",

	// ── Transaction ───────────────────────────────────────────────────────────
	TRANSACTION_EXPIRED: "Transaction expired",
	DUPLICATE_TRANSACTION: "Duplicate transaction",
	BUSY: "Network busy, please retry",
	PLATFORM_NOT_ACTIVE: "Network platform is not active",
	INVALID_TRANSACTION: "Invalid transaction",
	INVALID_TRANSACTION_BODY: "Malformed transaction",

	// ── Fees / Gas ────────────────────────────────────────────────────────────
	INSUFFICIENT_GAS: "Not enough gas",
	INSUFFICIENT_TX_FEE: "Insufficient transaction fee",
	MAX_GAS_LIMIT_EXCEEDED: "Gas limit exceeded",
	FEE_SCHEDULE_FILE_PART_UPLOADED: "Fee schedule update in progress",

	// ── Authorization ─────────────────────────────────────────────────────────
	AUTHORIZATION_FAILED: "Authorization failed",
	INVALID_SIGNATURE: "Invalid signature",
	KEY_NOT_PROVIDED: "Required key not provided",
	UNAUTHORIZED: "Unauthorized operation",
};

// ─── Public API ─────────────────────────────────────────────────────────────

/**
 * Scans the error message for a Hedera comma-separated error code string,
 * looks up the last UPPER_SNAKE code in CONTRACT_ERROR_MESSAGES, and returns
 * the mapped message. Falls back to "Transaction failed" if nothing matches.
 *
 * @example
 * formatContractError(err)
 * // "execution reverted: CONTRACT_REVERT_EXECUTED, TOKEN_NOT_ASSOCIATED_TO_ACCOUNT"
 * // → "Token not associated to your account"
 */
export function formatContractError(err: unknown): string {
	const message =
		typeof (err as Error)?.message === "string"
			? (err as Error).message
			: String(err);

	const codes = message.match(/\b[A-Z][A-Z0-9_]{2,}\b/g);
	if (codes) {
		for (let i = codes.length - 1; i >= 0; i--) {
			const mapped = CONTRACT_ERROR_MESSAGES[codes[i]];
			if (mapped) return mapped;
		}
	}

	return "";
}

/**
 * Logs a short human-readable contract error to the console and returns
 * the formatted message. Attach an optional `context` label for clarity.
 *
 * @example
 * logContractError(err, "openLong")
 * // → [Contract] openLong: Token not associated to your account
 */
export function logContractError(err: unknown, context?: string): string {
	const short = formatContractError(err);
	const label = context
		? `[Contract] ${context}: ${short}`
		: `[Contract] ${short}`;
	console.error(label, err);
	return short;
}

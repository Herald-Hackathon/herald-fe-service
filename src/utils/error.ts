import {
	BaseError,
	ContractFunctionExecutionError,
	ContractFunctionRevertedError,
	InsufficientFundsError,
	TransactionExecutionError,
	UserRejectedRequestError,
} from "viem";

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

// ─── Helpers ────────────────────────────────────────────────────────────────

/**
 * Translates a raw Hedera/EVM error code to a human-readable message.
 * Falls back to a title-cased version of the code if no mapping exists.
 */
function translateCode(code: string): string {
	return (
		CONTRACT_ERROR_MESSAGES[code] ??
		code
			.toLowerCase()
			.replace(/_/g, " ")
			.replace(/^\w/, (c) => c.toUpperCase())
	);
}

/**
 * Extract the meaningful error code from a Hedera/EVM revert reason string.
 *
 * The node returns strings like:
 *   "CONTRACT_REVERT_EXECUTED, TOKEN_NOT_ASSOCIATED_TO_ACCOUNT"
 *
 * We prefer the last UPPER_SNAKE token which is the specific error code,
 * then translate it via CONTRACT_ERROR_MESSAGES.
 */
function extractRevertCode(reason: string): string {
	const parts = reason.split(",").map((s) => s.trim());
	const codes = parts.filter((p) => /^[A-Z][A-Z0-9_]{2,}$/.test(p));
	const code = codes.length > 0 ? codes[codes.length - 1] : reason.trim();
	return translateCode(code);
}

/**
 * Recursively walk viem's error chain to find the deepest relevant cause.
 * Stops at `ContractFunctionRevertedError`, `InsufficientFundsError`, and
 * other leaf node errors that carry the concrete failure reason.
 */
function walkCause(err: BaseError): BaseError {
	if (
		err instanceof ContractFunctionRevertedError ||
		err instanceof InsufficientFundsError ||
		!err.cause ||
		!(err.cause instanceof BaseError)
	) {
		return err;
	}
	return walkCause(err.cause);
}

// ─── Public API ─────────────────────────────────────────────────────────────

/**
 * Formats any viem / wagmi / unknown error into a short, human-readable
 * string suitable for console output, toasts, and UI error messages.
 *
 * Discrimination order (viem `error.name` pattern):
 *   1. UserRejectedRequestError  → "Rejected by wallet"
 *   2. ContractFunctionExecutionError → "<revert reason | shortMessage>"
 *   3. ContractFunctionRevertedError  → "<reason | shortMessage>"
 *   4. InsufficientFundsError    → "Insufficient funds"
 *   5. TransactionExecutionError → recurses into cause
 *   6. BaseError (any other viem error) → shortMessage
 *   7. Unknown errors            → message first line or String(err)
 *
 * @see https://viem.sh/docs/error-handling
 * @see https://wagmi.sh/react/guides/error-handling
 */
export function formatContractError(err: unknown): string {
	// 1. User rejected the transaction in their wallet
	if (err instanceof UserRejectedRequestError) {
		return "Rejected by wallet";
	}

	// 2. Contract function execution / simulation error (most common)
	if (err instanceof ContractFunctionExecutionError) {
		const leaf = err.cause instanceof BaseError ? walkCause(err.cause) : null;

		if (leaf instanceof ContractFunctionRevertedError) {
			const raw = leaf.reason ?? leaf.shortMessage;
			return raw ? extractRevertCode(raw) : "Unknown revert reason";
		}

		if (leaf instanceof InsufficientFundsError) {
			return "Insufficient funds";
		}

		// Fall back to the outer shortMessage (e.g. "gas too low")
		return err.shortMessage ?? err.message.split("\n")[0];
	}

	// 3. Bare revert error (e.g. from readContract / estimateGas paths)
	if (err instanceof ContractFunctionRevertedError) {
		const raw = err.reason ?? err.shortMessage;
		return raw ? extractRevertCode(raw) : "Unknown revert reason";
	}

	// 4. Insufficient funds at the node level
	if (err instanceof InsufficientFundsError) {
		return "Insufficient funds for transaction";
	}

	// 5. Transaction execution error — recurse into its cause
	if (err instanceof TransactionExecutionError) {
		if (err.cause instanceof BaseError) {
			return formatContractError(err.cause);
		}
		return err.shortMessage;
	}

	// 6. Any other viem BaseError — use its shortMessage
	if (err instanceof BaseError) {
		return err.shortMessage;
	}

	// 7. Non-viem errors (plain Error, network errors, etc.)
	const message =
		typeof (err as Error)?.message === "string"
			? (err as Error).message
			: String(err);
	// Try to extract Hedera revert reason from raw message string as last resort
	const revertMatch = message.match(
		/execution reverted:\s*([^\n\[\]]+?)(?:\s*\[|$)/i,
	);
	if (revertMatch) {
		return extractRevertCode(revertMatch[1]);
	}
	return message.split("\n")[0] || "An unexpected error occurred";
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
	const label = context ? `[Contract] ${context}: ${short}` : `[Contract] ${short}`;
	console.error(label, err);
	return short;
}

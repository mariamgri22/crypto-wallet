export function mapEthersErrorToMessage(error: any): string | null {
  const code = error?.code ?? error?.reason ?? null;

  if (code === "INSUFFICIENT_FUNDS") return "Insufficient ETH for gas fees";
  if (code === "NETWORK_ERROR") return "Network error. Please try again";
  if (code === "UNPREDICTABLE_GAS_LIMIT" || code === "CALL_EXCEPTION") {
    return "Transaction could not be estimated. Check inputs and try again";
  }
  if (typeof error?.message === "string" && error.message.includes("gas")) {
    return "Gas estimation failed. Check your balance";
  }

  return null;
}

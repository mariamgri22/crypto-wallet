"use server";

import { ethers } from "ethers";
import { TransactionResult } from "@/types";
import { getWallet } from "@/lib/blockchain";
import { clearCache } from "@/lib/utils";
import { isValidAmount, isValidEthAddress } from "@/lib/validator";
import { mapEthersErrorToMessage } from "@/lib/errorMapper";
import { getWalletBalance, transferUSDC } from "../lib/walletService";


export async function executeTransaction(
  type: "deposit" | "withdraw",
  amount: string,
  address: string
): Promise<TransactionResult> {
  if (!isValidAmount(amount)) return { success: false, error: "Invalid amount" };
  if (!isValidEthAddress(address)) return { success: false, error: "Invalid Ethereum address" };

  try {
    const wallet = getWallet();
    if (!wallet?.address) return { success: false, error: "Server wallet not available" };

    const amountInUnits = ethers.parseUnits(amount, 6);

    if (type === "withdraw") {
      const balance = await getWalletBalance(wallet.address);
      const balanceInUnits = ethers.parseUnits(String(balance ?? "0"), 6);

      if (balanceInUnits < amountInUnits) return { success: false, error: "Insufficient balance" };

      const receipt = await transferUSDC(wallet, address, amountInUnits);
      clearCache();
      return { success: true, hash: receipt.transactionHash ?? receipt.hash };
    }

    return {
      success: false,
      error: `Deposit requires sending USDC from ${address} to ${wallet.address}. Please use your wallet app to send ${amount} USDC.`,
    };
  } catch (error: any) {
    console.error("Transaction error:", error);
    return { success: false, error: mapEthersErrorToMessage(error) ?? error?.message ?? "Transaction failed" };
  }
}

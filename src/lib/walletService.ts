import { ethers } from "ethers";
import { config } from "@/lib/utils";

const ERC20_ABI = ["function transfer(address to, uint256 amount) returns (bool)"];

export async function transferUSDC(
  wallet: ethers.Signer,
  to: string,
  amount: bigint
) {
  const contract = new ethers.Contract(config.usdcContract, ERC20_ABI, wallet);
  const tx = await contract.transfer(to, amount);
  const receipt = await tx.wait();
  return receipt;
}

export async function getWalletBalance(walletAddress: string) {
  const { getBalance } = await import("@/lib/blockchain");
  return getBalance(walletAddress);
}

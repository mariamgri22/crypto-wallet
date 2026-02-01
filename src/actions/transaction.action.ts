"use server";

import { getWallet, getBalance } from '@/lib/blockchain';
import { clearCache, config } from '@/lib/utils';
import { TransactionResult } from '@/types';
import { ethers } from 'ethers';

export async function executeTransaction(
  type: 'deposit' | 'withdraw',
  amount: string,
  address: string
): Promise<TransactionResult> {
  if (!amount || parseFloat(amount) <= 0) {
    return { success: false, error: 'Invalid amount' };
  }

  if (!address || !/^0x[a-fA-F0-9]{40}$/.test(address)) {
    return { success: false, error: 'Invalid Ethereum address' };
  }

  try {
    const wallet = getWallet();
    const contract = new ethers.Contract(
      config.usdcContract,
      ['function transfer(address to, uint256 amount) returns (bool)'],
      wallet
    );

    const amountInWei = ethers.parseUnits(amount, 6);

    if (type === 'withdraw') {
      const balance = await getBalance(wallet.address);
      if (balance < parseFloat(amount)) {
        return { success: false, error: 'Insufficient balance' };
      }

      const tx = await contract.transfer(address, amountInWei);

      const receipt = await tx.wait();

      clearCache();
      return { success: true, hash: receipt.hash };
    } else {
      return {
        success: false,
        error: `Deposit requires sending USDC from ${address} to ${wallet.address}. Please use your wallet app (MetaMask, etc.) to send ${amount} USDC to ${wallet.address}`,
      };
    }
  } catch (error: any) {
    console.error('Transaction error:', error);

    if (error.code === 'INSUFFICIENT_FUNDS') {
      return { success: false, error: 'Insufficient ETH for gas fees' };
    }
    if (error.code === 'NETWORK_ERROR') {
      return { success: false, error: 'Network error. Please try again' };
    }
    if (error.message?.includes('gas')) {
      return { success: false, error: 'Gas estimation failed. Check your balance' };
    }

    return {
      success: false,
      error: error.message || 'Transaction failed. Please try again',
    };
  }
}

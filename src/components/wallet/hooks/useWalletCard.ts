import { WalletData } from '@/types';

export function useWalletCard(data: WalletData) {
  const isPositive = data.profitLoss >= 0;

  return {
    isPositive,
    balance: data.balance,
    profitLoss: data.profitLoss,
    profitLossPercent: data.profitLossPercent,
    address: data.address,
  };
}

'use server';

import { WalletData, DataPoint, TimeRange, TransactionResult } from '@/types';
import { getCache, setCache, clearCache, config } from '@/lib/utils';
import { generateChartData } from '@/lib/data';
import { getWallet, getBalance } from '@/lib/blockchain';

export async function getWalletData(): Promise<WalletData> {
  const cached = getCache<WalletData>('wallet');
  if (cached) return cached;

  try {
    const wallet = getWallet();
    const balance = await getBalance(wallet.address);

    const data: WalletData = {
      address: wallet.address,
      balance,
      profitLoss: balance * 0.05,
      profitLossPercent: 5,
    };

    setCache('wallet', data);
    return data;
  } catch (error) {
    return { address: '', balance: 0, profitLoss: 0, profitLossPercent: 0 };
  }
}

export async function getChartData(range: TimeRange): Promise<DataPoint[]> {
  const cached = getCache<DataPoint[]>(`chart:${range}`);
  if (cached) return cached;

  const wallet = await getWalletData();

  const data = generateChartData(wallet.balance, wallet.profitLoss, range);

  setCache(`chart:${range}`, data);
  return data;
}
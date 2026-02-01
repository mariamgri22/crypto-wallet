export interface WalletData {
  address: string;
  balance: number;
  profitLoss: number;
  profitLossPercent: number;
}

export interface DataPoint {
  timestamp: number;
  date: string;
  value: number;
}

export type TimeRange = '1H' | '6H' | '1D' | '1W' | '1M' | 'All';

export interface TransactionResult {
  success: boolean;
  hash?: string;
  error?: string;
}

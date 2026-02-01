'use client';

import { motion } from 'framer-motion';
import { WalletData } from '@/types';
import { WalletHeader } from './WalletHeader';
import { WalletBalance } from './WalletBalance';
import { WalletActions } from './WalletActions';
import { useWalletCard } from './hooks/useWalletCard';

interface Props {
  data: WalletData;
  onDeposit: () => void;
  onWithdraw: () => void;
}

export default function WalletCard({ data, onDeposit, onWithdraw }: Props) {
  const wallet = useWalletCard(data);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/95 min-w-xl backdrop-blur-sm rounded-lg p-5 shadow-2xl"
    >
      <div className="flex items-center justify-between">
        <WalletHeader address={wallet.address} />
      </div>

      <WalletBalance
        balance={wallet.balance}
        profitLoss={wallet.profitLoss}
        profitLossPercent={wallet.profitLossPercent}
        isPositive={wallet.isPositive}
      />

      <WalletActions onDeposit={onDeposit} onWithdraw={onWithdraw} />
    </motion.div>
  );
}

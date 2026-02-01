import { motion } from 'framer-motion';
import ArrowDeposit from '@/assets/ArrowDeposit';
import ArrowWithdraw from '@/assets/ArrowWithdraw';

interface Props {
  onDeposit: () => void;
  onWithdraw: () => void;
}

export function WalletActions({ onDeposit, onWithdraw }: Props) {
  return (
    <div className="flex gap-4">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onDeposit}
        className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-[13px] rounded-lg shadow-lg"
      >
        <ArrowDeposit /> Deposit
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onWithdraw}
        className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 font-semibold py-[13px] rounded-lg border-2 border-gray-200"
      >
        <ArrowWithdraw /> Withdraw
      </motion.button>
    </div>
  );
}

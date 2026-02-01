'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { WalletData, DataPoint, TimeRange } from '@/types';
import {  executeTransaction } from '@/actions/transaction.action';
import Modal from './Modal';
import Chart from './chart/Chart';
import WalletCard from './wallet/WalletCard';
import { getChartData } from '@/actions/wallet.action';

interface Props {
  wallet: WalletData;
  chart: DataPoint[];
}

export default function Dashboard({ wallet, chart }: Props) {
  const [chartData, setChartData] = useState(chart);
  const [range, setRange] = useState<TimeRange>('1D');
  const [modal, setModal] = useState<{ open: boolean; type: 'deposit' | 'withdraw' }>({
    open: false,
    type: 'deposit',
  });

  const handleRangeChange = async (newRange: TimeRange) => {
    setRange(newRange);
    const data = await getChartData(newRange);
    setChartData(data);
  };

  const handleTransaction = async (amount: string, address: string) => {
    const result = await executeTransaction(modal.type, amount, address);

    if (result.success) window.location.reload();
    else throw new Error(result.error);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex h-screen items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #C34A28 0%, #A03D1F 50%, #8B3419 100%)' }}
      >
        <div className=" mx-auto">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <WalletCard
              data={wallet}
              onDeposit={() => setModal({ open: true, type: 'deposit' })}
              onWithdraw={() => setModal({ open: true, type: 'withdraw' })}
            />
            <Chart data={chartData} range={range} onRangeChange={handleRangeChange} />
          </div>
        </div>
      </motion.div>

      <Modal
        isOpen={modal.open}
        onClose={() => setModal({ ...modal, open: false })}
        type={modal.type}
        onSubmit={handleTransaction}
      />
    </>
  );
}

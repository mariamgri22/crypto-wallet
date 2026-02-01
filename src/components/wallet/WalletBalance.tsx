import NumberFlow from '@number-flow/react';

interface Props {
  balance: number;
  profitLoss: number;
  profitLossPercent: number;
  isPositive: boolean;
}

export function WalletBalance({ balance, profitLoss, profitLossPercent, isPositive }: Props) {
  return (
    <div className="mb-2">
      <div className="flex items-baseline gap-3">
        <NumberFlow
          value={balance}
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
          className="text-[40px] text-black"
        />
        <span className="text-3xl text-black">USDC</span>
      </div>

      <div
        className={`flex items-center gap-2 mt-3 ${isPositive ? 'text-green-600' : 'text-red-600'}`}
      >
        <NumberFlow
          value={profitLoss}
          format={{
            style: 'currency',
            currency: 'USD',
            signDisplay: 'always',
          }}
          className="text-lg font-semibold"
        />
        <span>
          {isPositive ? '▲' : '▼'} {profitLossPercent.toFixed(2)}%
        </span>
      </div>
    </div>
  );
}

import { formatAddress } from '@/lib/utils';
import WalletIcon from '@/assets/WalletIcon';

interface Props {
  address: string;
}

export function WalletHeader({ address }: Props) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white text-2xl font-bold">
        <WalletIcon />
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-800">My Wallet</h2>
        <p className="text-sm text-gray-500">{formatAddress(address)}</p>
      </div>
    </div>
  );
}

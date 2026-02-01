import { getWalletData, getChartData } from '@/actions/wallet.action';
import Dashboard from '@/components/Dashboard';

export default async function Page() {
  const [wallet, chart] = await Promise.all([getWalletData(), getChartData('1D')]);

  return <Dashboard wallet={wallet} chart={chart} />;
}

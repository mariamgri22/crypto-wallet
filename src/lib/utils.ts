export const config = {
  demoMode: process.env.DEMO_MODE === 'true',
  rpcUrl: process.env.NEXT_PUBLIC_RPC_URL || '',
  usdcContract:
  process.env.NEXT_PUBLIC_USDC_CONTRACT || '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
  etherscanKey: process.env.NEXT_PUBLIC_ETHERSCAN_API_KEY || '',
  privateKey: process.env.WALLET_PRIVATE_KEY || '',
  cacheTTL: process.env.CACHE_TTL ? parseInt(process.env.CACHE_TTL) : 300000, 
};

const cache = new Map<string, { data: any; time: number }>();

export const getCache = <T>(key: string): T | null => {
  const item = cache.get(key);
  if (!item || Date.now() - item.time > config.cacheTTL) return null;
  return item.data;
};

export const setCache = (key: string, data: any) => {
  cache.set(key, { data, time: Date.now() });
};

export const clearCache = () => cache.clear();

export const formatCurrency = (n: number) => n.toFixed(2);
export const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

import { ethers } from 'ethers';
import { config } from './utils';

const ABI = ['function balanceOf(address) view returns (uint256)'];

export const getWallet = () => {
  const provider = new ethers.JsonRpcProvider(config.rpcUrl);
  return new ethers.Wallet(config.privateKey, provider);
};

export const getBalance = async (address: string): Promise<number> => {
  const wallet = getWallet();
  const contract = new ethers.Contract(config.usdcContract, ABI, wallet);
  const balance = await contract.balanceOf(address);
  return parseFloat(ethers.formatUnits(balance, 6));
};

export function isValidEthAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

export function isValidAmount(amount: string): boolean {
  return !!amount && !Number.isNaN(Number(amount)) && parseFloat(amount) > 0;
}

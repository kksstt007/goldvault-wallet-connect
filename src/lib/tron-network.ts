// Browser-safe helpers shared by the wallet hook and tests (no wallet SDK imports here).

/** Chain id of TRON Mainnet, derived from the last 8 hex chars of the genesis block id. */
export const TRON_MAINNET_CHAIN_ID = "0x2b6653dc";

export type NetworkInfo = { networkType: string; chainId: string; fullNode: string };

/** The app only works on TRON Mainnet; any other chain (Shasta, Nile, custom) is rejected. */
export function isTronMainnet(network: Pick<NetworkInfo, "networkType" | "chainId"> | null): boolean {
  if (!network) return false;
  return network.networkType === "Mainnet" && network.chainId.toLowerCase() === TRON_MAINNET_CHAIN_ID;
}

export function shortenAddress(address: string, head = 6, tail = 6): string {
  if (address.length <= head + tail + 3) return address;
  return `${address.slice(0, head)}…${address.slice(-tail)}`;
}

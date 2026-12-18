/**
 * Use deBridge's internal chain ID (`chainId`) in API requests. It can differ
 * from the network's native chain ID (`originalChainId`).
 *
 * @see https://dln.debridge.finance/v1.0/supported-chains-info
 * @see https://docs.debridge.com/dln-details/overview/fees-supported-chains
 */
export const CHAIN_IDS = {
  Ethereum: 1,
  Optimism: 10,
  BNB: 56, // BNB Chain
  Polygon: 137,
  Tempo: 4217,
  Robinhood: 4663,
  Arc: 5042,
  Base: 8453,
  Arbitrum: 42161,
  Avalanche: 43114,
  Linea: 59144,
  Solana: 7565164,
  Cronos: 100000019,
  HyperEVM: 100000022,
  TRON: 100000026,
  Injective: 100000029,
  Monad: 100000030,
  MegaETH: 100000031,
};

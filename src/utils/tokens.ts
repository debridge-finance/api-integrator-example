export const EVM_NATIVE_TOKEN = {
  address: "0x0000000000000000000000000000000000000000",
  decimals: 18 // Common default for EVM chains
};

export const SOL = {
  nativeSol: "11111111111111111111111111111111",
  wrappedSol: "So11111111111111111111111111111111111111112",
  decimals: 9
}

export const USDC = {
  SOLANA: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  BASE: "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
  POLYGON: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
  ARBITRUM: "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
  BNB: "0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d",
  ARC: EVM_NATIVE_TOKEN.address // Native USDC on Arc uses 18 decimals.
}

export const USDT = {
  TRON: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
  MegaETH: "0xb8ce59fc3717ada4c02eadf9682a9e934f625ebb",
}

export const USDM = {
  MegaETH: "0xfafddbb3fc7688494971a79cc65dca3ef82079e7"
}

export const TRX = {
  sentinel: "T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuWwb",
}
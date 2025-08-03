import { createConfig, http } from 'wagmi'
import { liskSepolia } from 'wagmi/chains'
import { metaMask } from 'wagmi/connectors'

// Lisk Sepolia configuration
export const liskSepoliaConfig = {
  ...liskSepolia,
  rpcUrls: {
    default: {
      http: ['https://rpc-sepolia.lisk.com']
    }
  }
}

// Contract addresses
export const CONTRACTS = {
  USDC_SEPOLIA: '0x181D675e1d7958Aa0034A45fDeE619Fd345Fa71A',
  WRAPPED_LSK: '0x00Bb2C36F94B46a903C663e996dF21ef7b804',
  CAMPAIGN_FACTORY: '0xEb322c3727fDFb28DCA3C264aA0EF912eDF6d47c'
}

// Wagmi configuration
export const config = createConfig({
  chains: [liskSepoliaConfig],
  connectors: [
    metaMask()
  ],
  transports: {
    [liskSepoliaConfig.id]: http('https://rpc-sepolia.lisk.com')
  }
})

// NFT.Storage configuration
export const NFT_STORAGE_KEY = '285a98d9.55d85615b85a4d958c1ecd65e5cd10a8'

// Utility functions
export const formatEther = (value: bigint): string => {
  return (Number(value) / 1e18).toFixed(4)
}

export const parseEther = (value: string): bigint => {
  return BigInt(Math.round(parseFloat(value) * 1e18))
}

export const shortenAddress = (address: string): string => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}
import { parseAbi } from 'viem'

const metadata = [
  'function name() view returns (string)',
  'function symbol() view returns (string)'
] as const

export const nftAbi = parseAbi([
  ...metadata,
  'function ownerOf(uint256 id) view returns (address)'
])
export const usdcAbi = parseAbi([
  ...metadata,
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)'
])
export const nft = '0xae2a37b60b7af7fcca8167df617f82a34f22719c'
export const usdc = '0x1c7d4b196cb0c7b01d743fbc6116a902379c7238'

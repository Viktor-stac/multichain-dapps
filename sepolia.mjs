import assert from 'node:assert/strict'
import { createPublicClient, formatUnits, getContract, http, isAddress } from 'viem'
import { sepolia } from 'viem/chains'
import { nft, nftAbi, usdc, usdcAbi } from './app/abi.ts'

const client = createPublicClient({
  chain: sepolia,
  transport: http('https://ethereum-sepolia-rpc.publicnode.com')
})
assert.equal(await client.getChainId(), sepolia.id)
const token = getContract({ address: nft, abi: nftAbi, client })
const dollar = getContract({ address: usdc, abi: usdcAbi, client })
const [name, symbol, owner] = await Promise.all([
  token.read.name(), token.read.symbol(), token.read.ownerOf([1n])
])
assert.equal(name, 'RubberDuckERC721')
assert.equal(symbol, 'RUD')
assert.ok(isAddress(owner))
console.log('PASS ERC-721', name, symbol, 'ownerOf(1)', owner)
const [currency, ticker, decimals, supply] = await Promise.all([
  dollar.read.name(), dollar.read.symbol(),
  dollar.read.decimals(), dollar.read.totalSupply()
])
assert.equal(ticker, 'USDC')
assert.equal(decimals, 6)
assert.ok(supply > 0n)
console.log('PASS ERC-20', currency, formatUnits(supply, decimals), ticker)

import assert from 'node:assert/strict'
import ganache from 'ganache'
import { createPublicClient, createWalletClient, custom, parseGwei } from 'viem'
import { localhost as chain } from 'viem/chains'

const provider = ganache.provider({ logging: {quiet:true} })
try {
  const transport = custom(provider)
  const client = createPublicClient({ chain, transport })
  const wallet = createWalletClient({ chain, transport })
  const [account, to] = await wallet.getAddresses()
  assert.equal(await client.getChainId(), 1337)
  console.log('PASS  Localhost 1337 / EIP-1193')
  const balance = () => client.getBalance({address: to})
  const before = await balance()
  const value = parseGwei('5')
  assert.equal(value, 5000000000n)
  console.log('PASS  5 Gwei =', value.toString(), 'Wei')
  const hash = await wallet.sendTransaction({account, to, value})
  const receipt = await client.waitForTransactionReceipt({hash})
  assert.equal(receipt.status, 'success')
  console.log('PASS  receipt:', receipt.status, '/ block:', String(receipt.blockNumber))
  console.log(hash)
  const after = await balance()
  assert.equal(after - before, value)
  console.log('PASS  recipient balance (Wei)')
  console.log('before', String(before), '\nafter ', String(after))
} finally { await provider.disconnect() }

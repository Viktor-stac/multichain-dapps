import { createPublicClient, createWalletClient, custom, http } from 'viem'
import { sepolia, localhost } from 'viem/chains'
import 'viem/window'

export const networks = [sepolia, localhost]
export type Network = typeof networks[number]

export function reader(chain: Network) {
  const url = chain.id === sepolia.id
    ? 'https://ethereum-sepolia-rpc.publicnode.com'
    : 'http://127.0.0.1:8545'
  return createPublicClient({ chain, transport: http(url) })
}

export async function connect(chain: Network) {
  if (!window.ethereum) throw Error('Установите Web3-кошелёк')
  const wallet = createWalletClient({
    chain, transport: custom(window.ethereum)
  })
  await wallet.requestAddresses()
  if (await wallet.getChainId() !== chain.id) {
    await wallet.switchChain({ id: chain.id })
  }
  if (await wallet.getChainId() !== chain.id)
    throw Error('Выберите для сайта сеть ' + chain.name)
  const [account] = await wallet.getAddresses()
  if (!account) throw Error('Нет доступа к аккаунту')
  return { wallet, account }
}

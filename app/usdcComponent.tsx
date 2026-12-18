import { formatUnits, getContract } from 'viem'
import { reader, Network } from './client'
import { usdc, usdcAbi } from './abi'
import Action from './Action'

export default function Usdc({chain}: {chain: Network}) {
  async function supply() {
    const { read } = getContract({
      address: usdc, abi: usdcAbi, client: reader(chain)
    })
    const [name, symbol, decimals, total] = await Promise.all([
      read.name(), read.symbol(), read.decimals(), read.totalSupply()
    ])
    return name + ' · decimals = ' + decimals +
      '\nВыпуск: ' + formatUnits(total, decimals) + ' ' + symbol
  }
  return <section><h2>USDC · ERC-20</h2>
    <p>{usdc}</p>
    <Action label="Узнать объём выпуска" run={supply}/>
  </section>
}

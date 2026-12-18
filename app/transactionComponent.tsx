import { useState } from 'react'
import { isAddress, parseGwei, zeroAddress } from 'viem'
import { connect, reader, Network } from './client'
import Action from './Action'

export default function Transfer({chain}: {chain: Network}) {
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('5')
  async function send() {
    if (!isAddress(to) || to === zeroAddress)
      throw Error('Проверьте адрес получателя')
    if (!/^\d+(\.\d{1,9})?$/.test(amount) || parseGwei(amount) <= 0n)
      throw Error('Проверьте сумму в Gwei')
    const { wallet, account } = await connect(chain)
    const hash = await wallet.sendTransaction({
      account, chain, to, value: parseGwei(amount)
    })
    const receipt = await reader(chain).waitForTransactionReceipt({ hash })
    return receipt.status + ' · блок ' + receipt.blockNumber + '\n' + hash
  }
  return <section><h2>Перевод ETH</h2>
    <label>Получатель<input value={to} placeholder="0x…"
      onChange={e => setTo(e.target.value)}/></label>
    <label>Сумма в Gwei<input value={amount}
      onChange={e => setAmount(e.target.value)}/></label>
    <Action label="Отправить" run={send}/>
  </section>
}

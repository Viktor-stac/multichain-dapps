import { connect, reader, Network } from './client'
import Action from './Action'

export default function Wallet({chain}: {chain: Network}) {
  async function balance() {
    const { account } = await connect(chain)
    const wei = await reader(chain).getBalance({ address: account })
    return account + '\nБаланс: ' + wei + ' Wei'
  }
  return <section><h2>Кошелёк</h2>
    <Action label="Подключить и обновить баланс" run={balance}/>
  </section>
}

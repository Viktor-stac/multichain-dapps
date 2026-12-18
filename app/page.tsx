'use client'
import { useState } from 'react'
import { networks } from './client'
import Wallet from './walletComponent'
import Transfer from './transactionComponent'
import Token from './tokenComponent'
import Usdc from './usdcComponent'

export default function Home() {
  const [index, select] = useState(0)
  const chain = networks[index]
  return <main className="mx-auto max-w-3xl p-6">
    <header className="flex flex-wrap justify-between items-center">
      <h1>Multichain dApps</h1>
      <select aria-label="Сеть" value={index}
        onChange={e => select(Number(e.target.value))}>
        {networks.map((n,i) =>
          <option key={n.id} value={i}>{n.name} · {n.id}</option>)}
      </select>
    </header>
    <div key={chain.id}>
      <Wallet chain={chain}/>
      <Transfer chain={chain}/>
      {!index && <><Token chain={chain}/><Usdc chain={chain}/></>}
    </div>
  </main>
}

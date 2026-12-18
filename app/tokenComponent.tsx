import { useState } from 'react'
import { getContract, isAddress } from 'viem'
import { reader, Network } from './client'
import { nft, nftAbi } from './abi'
import Action from './Action'

export default function Token({chain}: {chain: Network}) {
  const [address, setAddress] = useState<string>(nft)
  const [id, setId] = useState('1')
  async function info() {
    if (!isAddress(address) || !/^\d+$/.test(id))
      throw Error('Проверьте адрес и номер NFT')
    const { read } = getContract({
      address, abi: nftAbi, client: reader(chain)
    })
    const [name, symbol, owner] = await Promise.all([
      read.name(), read.symbol(), read.ownerOf([BigInt(id)])
    ])
    return name + ' (' + symbol + ')\nВладелец №' + id + ': ' + owner
  }
  return <section><h2>NFT · ERC-721</h2>
    <label>Контракт<input value={address}
      onChange={e => setAddress(e.target.value)}/></label>
    <label>Номер NFT<input value={id}
      onChange={e => setId(e.target.value)}/></label>
    <Action label="Проверить владельца" run={info}/>
  </section>
}

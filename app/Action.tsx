import { useState } from 'react'

export default function Action({label, run}: {
  label: string, run: () => Promise<string>
}) {
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState('')
  async function click() {
    setBusy(true)
    setResult('Ожидание ответа…')
    try { setResult(await run()) }
    catch (e) {
      setResult(e instanceof Error ? e.message.split('\n')[0] : String(e))
    } finally { setBusy(false) }
  }
  return <><button disabled={busy} onClick={click}>{label}</button>
    <output>{result}</output></>
}

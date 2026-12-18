import { useState } from 'react'
import { CONFIG } from './data'

export default function ContactForm() {
  const [state, setState] = useState({ status: 'idle', msg: '' })
  async function onSubmit(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    if (!CONFIG.apiUrl) {
      // tanpa backend PHP: buka aplikasi email pengunjung
      const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`)
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Pesan dari portofolio: ' + f.name)}&body=${body}`
      return
    }
    setState({ status: 'sending', msg: 'Mengirim…' })
    try {
      const r = await fetch(CONFIG.apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
      const j = await r.json()
      if (!r.ok || !j.ok) throw new Error(j.error || 'Gagal mengirim')
      e.currentTarget.reset()
      setState({ status: 'ok', msg: 'Terima kasih! Pesanmu sudah terkirim.' })
    } catch (err) {
      setState({ status: 'err', msg: 'Maaf, pesan gagal terkirim. Coba lewat email langsung.' })
    }
  }
  return (
    <form className="form" onSubmit={onSubmit}>
      <input name="name" placeholder="Nama" required maxLength="80" />
      <input name="email" type="email" placeholder="Email" required maxLength="120" />
      <textarea name="message" placeholder="Pesan" required maxLength="2000" />
      <input className="hp" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <button className="btn pk" type="submit" disabled={state.status === 'sending'}>Kirim pesan →</button>
      {state.msg && <p className={'msg' + (state.status === 'err' ? ' err' : '')}>{state.msg}</p>}
    </form>
  )
}

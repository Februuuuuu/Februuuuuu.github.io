import { useCallback, useRef, useState } from 'react'
// Musik latar lo-fi buatan sendiri (Web Audio), tanpa file audio berhak cipta.
const N = m => 440 * Math.pow(2, (m - 69) / 12)
const CH = [[57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65], [52, 55, 59, 62]]
const MEL = [76, null, 79, 76, 74, null, 72, null, 69, 72, null, 74, 76, null, null, null]

function tone(s, f, t, d, type, v) {
  const o = s.ac.createOscillator(), g = s.ac.createGain()
  o.type = type; o.frequency.value = f
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + d)
  o.connect(g); g.connect(s.master); o.start(t); o.stop(t + d + 0.05)
}
function bar(s, t, i) {
  const ch = CH[i % 4], b = 60 / 78
  ch.forEach((m, k) => tone(s, N(m), t + k * 0.02, b * 4, 'sine', 0.05))
  tone(s, N(ch[0] - 24), t, b * 2, 'triangle', 0.13); tone(s, N(ch[0] - 24), t + b * 2, b * 2, 'triangle', 0.1)
  MEL.forEach((m, k) => { if (m && (k + i) % 3 !== 1) tone(s, N(m + (i % 4 === 2 ? -2 : 0)), t + k * b / 4, b * 0.9, 'triangle', 0.06) })
  for (let k = 0; k < 8; k++) tone(s, N(ch[k % 4] + 12), t + k * b / 2, b * 0.5, 'sine', 0.018)
}

export default function useMusic() {
  const ref = useRef({})
  const [playing, setPlaying] = useState(false)
  const toggle = useCallback(() => {
    const s = ref.current
    if (s.playing) { clearInterval(s.timer); s.ac.suspend(); s.playing = false; setPlaying(false); return }
    if (!s.ac) {
      const ac = new (window.AudioContext || window.webkitAudioContext)()
      const master = ac.createGain(); master.gain.value = 0.8
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200
      master.connect(lp); lp.connect(ac.destination)
      Object.assign(s, { ac, master, step: 0 })
    }
    s.ac.resume()
    let next = s.ac.currentTime + 0.1
    s.timer = setInterval(() => { while (next < s.ac.currentTime + 1.5) { bar(s, next, s.step++); next += 60 / 78 * 4 } }, 300)
    s.playing = true; setPlaying(true)
  }, [])
  return { playing, toggle }
}

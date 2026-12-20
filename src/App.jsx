import { useEffect, useState, useCallback } from 'react'
import { CONFIG, NAV, SKILLS, PROJECTS, EXPERIENCE, CERTS } from './data'
import useMusic from './useMusic'

const photo = import.meta.env.BASE_URL + 'photo.jpg'
const STRIP = Array(8).fill('UI/UX Design ✦ Figma ✦ Prototyping ✦ Manual Testing ✦ ').join('')

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')
  const { playing, toggle } = useMusic()

  const say = useCallback(m => { setToast(m); setTimeout(() => setToast(''), 3200) }, [])
  const openCV = e => {
    e.preventDefault(); setOpen(false)
    CONFIG.cvUrl ? window.open(CONFIG.cvUrl, '_blank', 'noopener') : say('Link CV belum diisi (src/data.js → cvUrl)')
  }

  useEffect(() => {
    const ids = ['home', 'about', 'skills', 'projects', 'experience', 'certificates', 'contact']
    const onScroll = () => {
      const y = window.scrollY + 130; let cur = 'home'
      ids.forEach(id => { const el = document.getElementById(id); if (el && el.offsetTop <= y) cur = id })
      setActive(cur)
      setProgress(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100)
    }
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const k = e => e.key === 'Escape' && setModal(null)
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])

  useEffect(() => { const t = setTimeout(() => say('🎵 Klik Play music untuk menyalakan musik latar'), 1800); return () => clearTimeout(t) }, [say])

  const ext = { target: '_blank', rel: 'noopener noreferrer' }

  return (
    <>
      <nav>
        <div className="wrap">
          <a href="#home" className="logo">{CONFIG.name}</a>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(o => !o)}>☰</button>
          <div className={'links' + (open ? ' open' : '')}>
            {NAV.map(([id, label]) => (
              <a key={id} href={'#' + id} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
            ))}
            <a href="#" onClick={openCV}>CV</a>
          </div>
        </div>
        <div className="prog" style={{ width: progress + '%' }} />
      </nav>

      <header id="home">
        <div className="wrap hero">
          <div>
            <span className="badge">Information Technology Diploma Student</span>
            <h1>Februwati <span>Silalahi</span></h1>
            <p>UI/UX Design Intern candidate with hands-on experience in Figma, software testing, and data analysis.</p>
            <div className="cta">
              <a href="#contact" className="btn pk">Contact me</a>
              <a href="#projects" className="btn">View My Projects</a>
              <a href="#" className="btn" onClick={openCV}>Download CV ↓</a>
              <a href={CONFIG.figma} className="btn pk" {...ext}>Figma Design ↗</a>
            </div>
          </div>
          <div className="photo"><img alt={'Foto ' + CONFIG.name} src={photo} /></div>
        </div>
      </header>
      <div className="strip"><div>{STRIP}</div></div>

      <section className="s" id="about"><div className="wrap reveal">
        <h2>About me</h2>
        <p className="lead">I am an Information Technology student interested in UI/UX Design. I enjoy identifying software issues, designing test cases, analyzing data, and exploring technology to create better digital experiences.</p>
        <div className="grid">
          <div className="card pk"><h3>Education</h3><p>DEL Institute of Technology<br />Diploma in Information Technology<br />August 2024 – 2027 (Expected)</p></div>
          <div className="card lv"><h3>Personal info</h3><p>Based in Sidikalang, Sumatera Utara, Indonesia</p></div>
        </div>
        <a href="#home" className="btn back">↑ Kembali ke Home</a>
      </div></section>

      <section className="s" id="skills"><div className="wrap reveal">
        <h2>Skills</h2>
        <div className="grid">{SKILLS.map(s => <div key={s.t} className={'card ' + s.c}><h3>{s.t}</h3><p>{s.d}</p></div>)}</div>
      </div></section>

      <section className="s" id="projects"><div className="wrap reveal">
        <h2>Selected projects</h2>
        <div className="grid">
          {PROJECTS.map((p, i) => (
            <div key={p.t} className={'card ' + p.c}>
              <h3>{p.t}</h3><small>{p.s}</small>
              <ul>{p.l.map(x => <li key={x}>{x}</li>)}</ul>
              <button className="btn" style={{ marginTop: 16 }} onClick={() => setModal({ type: 'project', i })}>View Details</button>
            </div>
          ))}
        </div>
      </div></section>

      <section className="s" id="experience"><div className="wrap reveal">
        <h2>Experience</h2>
        <div className="grid">{EXPERIENCE.map(x => <div key={x.t} className={'card ' + x.c}><h3>{x.t}</h3><p>{x.d}</p></div>)}</div>
      </div></section>

      <section className="s" id="certificates"><div className="wrap reveal">
        <h2>Certifications</h2>
        <div className="grid">
          {CERTS.map((c, i) => (
            <button key={c.t} className={'card cert ' + c.c} onClick={() => setModal({ type: 'cert', i })}>
              <b>{c.t}</b><small>{c.d}</small><em>Lihat sertifikat →</em>
            </button>
          ))}
        </div>
      </div></section>

      <section id="contact"><div className="wrap">
        <h2>Contact</h2>
        <div className="clist">
          <a href={'mailto:' + CONFIG.email}>{CONFIG.email}</a>
          <a href={'https://wa.me/' + CONFIG.whatsapp} {...ext}>WhatsApp {CONFIG.whatsappLabel}</a>
          {CONFIG.linkedin && <a href={CONFIG.linkedin} {...ext}>LinkedIn</a>}
          {CONFIG.github && <a href={CONFIG.github} {...ext}>GitHub</a>}
          <a href={CONFIG.figma} {...ext}>Figma Portfolio ↗</a>
        </div>
      </div></section>

      <button className={'music' + (playing ? ' on' : '')} onClick={toggle} aria-label="Putar atau jeda musik">
        <span className="eq"><i /><i /><i /></span><span>{playing ? 'Pause music' : 'Play music'}</span>
      </button>

      {modal && (
        <div className="modal open" onClick={e => e.target === e.currentTarget && setModal(null)}>
          <div className="sheet">
            <button className="x" aria-label="Tutup" onClick={() => setModal(null)}>✕</button>
            {modal.type === 'project' ? (() => {
              const p = PROJECTS[modal.i]
              const links = p.links.length ? p.links : [{ label: 'Lihat GitHub', url: CONFIG.github || 'https://github.com/' }]
              return (<>
                <h3>{p.t}</h3><small>{p.s}</small>
                <ul className="ul">{p.l.map(x => <li key={x}>{x}</li>)}</ul>
                {links.map(l => <a key={l.url} className="btn pk" style={{ margin: '16px 8px 0 0' }} href={l.url} {...ext}>{l.label} ↗</a>)}
              </>)
            })() : (() => {
              const c = CERTS[modal.i]
              return (<>
                <h3>{c.t}</h3>
                {c.image
                  ? <img className="big" style={{ padding: 0, objectFit: 'contain', width: '100%', background: '#fff' }} alt={c.t} src={c.image} />
                  : <div className="big" style={{ background: `var(--c-${{ pk: 'pink', lv: 'lav', lm: 'lime', bl: 'blue' }[c.c]})` }}>{c.t}</div>}
                <p>{c.d}</p>
              </>)
            })()}
          </div>
        </div>
      )}
      <div className={'toast' + (toast ? ' show' : '')}>{toast}</div>
    </>
  )
}

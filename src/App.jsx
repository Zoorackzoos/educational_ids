import { useEffect, useState } from 'react'
import './App.css'

const menuItems = [
  { title: 'ML Observation Deck', detail: 'Explore detection models and live learning examples.', icon: '◈' },
  { title: 'Cybersecurity Word Encyclopedia', detail: 'Build your security vocabulary, one term at a time.', icon: '⌘' },
  { title: 'Help & About', detail: 'Learn how to use this educational IDS.', icon: '?' },
]

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [activeVisual, setActiveVisual] = useState(0)

  useEffect(() => {
    const visualTimer = window.setInterval(() => setActiveVisual((current) => (current + 1) % 3), 4800)
    return () => window.clearInterval(visualTimer)
  }, [])

  return (
    <main className={darkMode ? 'app app--dark' : 'app'}>
      <header className="topbar">
        <a className="home-link" href="#main-menu" aria-label="Main menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" /></svg></a>
        <p className="product-name">Educational <span>ML Powered IDS</span></p>
        <button className="theme-control" type="button" role="switch" aria-checked={darkMode} onClick={() => setDarkMode((enabled) => !enabled)}><span>Dark mode</span><span className="switch-track" aria-hidden="true"><span className="switch-knob" /></span></button>
      </header>
      <section id="main-menu" className="menu-shell" aria-labelledby="menu-heading">
        <div className="menu-copy">
          <p className="eyebrow">Welcome to your learning lab</p>
          <h1 id="menu-heading">Main Menu</h1>
          <p className="intro">Understand intrusion detection through practical machine learning and cybersecurity concepts.</p>
          <nav className="menu-actions" aria-label="Main menu options">
            {menuItems.map((item, index) => <button className="menu-button" type="button" key={item.title} onClick={() => setActiveVisual(index)}><span className="button-icon">{item.icon}</span><span className="button-copy"><strong>{item.title}</strong><small>{item.detail}</small></span><span className="button-arrow" aria-hidden="true">→</span></button>)}
          </nav>
        </div>
        <section className="visual-card" aria-label="Rotating cybersecurity visualizations">
          <div className={`visual-stage visual-stage--${activeVisual}`}><div className="visual-glow" /><div className="radar"><span /><span /><span /><i /></div><div className="network"><i /><i /><i /><i /></div><div className="code-lines"><span>01 01001001 01000100 01010011</span><span>02 anomaly_score: 0.08</span><span>03 packet.stream / secure</span><span>04 model.status: learning</span></div><div className="shield">{activeVisual === 0 ? 'AI' : activeVisual === 1 ? 'NET' : 'SEC'}</div></div>
          <div className="visual-caption"><span className="live-dot" />{['Model signal analysis', 'Network threat mapping', 'Security concepts'][activeVisual]}</div>
          <div className="pager" aria-hidden="true">{[0, 1, 2].map((dot) => <span className={activeVisual === dot ? 'is-active' : ''} key={dot} />)}</div>
        </section>
      </section>
      <footer>EDUCATIONAL ML POWERED IDS <span>•</span> Learn. Detect. Defend.</footer>
    </main>
  )
}

export default App

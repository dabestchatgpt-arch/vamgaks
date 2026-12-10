import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDownRight, ArrowUpRight, Gamepad2, Menu, X, Zap, Sparkles } from "lucide-react";
import "./style.css";

const games = [
  { number: "01", name: "DINO EMPIRE", tag: "PREHISTORIC • STRATEGY", art: "dino", icon: "🦖", color: "lime", description: "Game details coming soon." },
  { number: "02", name: "PEANUT", tag: "MYSTERY • CHAOS", art: "peanut", icon: "🥜", color: "gold", description: "Game details coming soon." },
  { number: "03", name: "NINJA ARENA", tag: "ACTION • ARENA", art: "ninja", icon: "忍", color: "violet", description: "Game details coming soon." },
  { number: "04", name: "CATCH THE DINO AND HAVE IT AND KEEP IT IN A ZOO", tag: "DINOSAURS • COLLECTION", art: "zoo", icon: "🦕", color: "cyan", description: "Game details coming soon." },
  { number: "05", name: "ROBOTS VS DINOSAURS", tag: "ROBOTS • DINOSAURS", art: "robots", icon: "🤖", color: "orange", description: "Game details coming soon." },
];

function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      const next = Math.min(100, Math.round((Date.now() - start) / 17));
      setProgress(next);
      if (next >= 100) {
        clearInterval(timer);
        setTimeout(onDone, 350);
      }
    }, 25);
    return () => clearInterval(timer);
  }, [onDone]);
  return (
    <div className="loader-screen">
      <div className="loader-grid" />
      <div className="loader-brand">VAMGAKS<span>®</span></div>
      <div className="dino-stage">
        <div className="dino-shadow" />
        <div className="runner">🦖</div>
        <div className="tiny-star star-one">✦</div>
        <div className="tiny-star star-two">✦</div>
      </div>
      <div className="loader-copy">A LITTLE ROAR BEFORE THE ACTION</div>
      <div className="loading-track"><div className="loading-fill" style={{ width: `${progress}%` }} /></div>
      <div className="loading-meta"><span>INITIALIZING THE PLAYGROUND</span><b>{progress}%</b></div>
      <div className="loader-foot">PLEASE WAIT, THE DINO IS RUNNING LATE.</div>
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const finishLoading = React.useCallback(() => setLoading(false), []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [loading]);

  const goToGames = () => {
    setMenuOpen(false);
    document.getElementById("games")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {loading && <Loader onDone={finishLoading} />}
      <div className="site-shell">
        <header className="topbar">
          <a className="brand" href="#home" aria-label="VAMGAKS home">
            <span className="brand-mark">V<span>7</span></span>
            <span className="brand-name">VAMGAKS<small>PLAY BEYOND</small></span>
          </a>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#home" onClick={() => setMenuOpen(false)}>HOME</a>
            <a href="#games" onClick={() => setMenuOpen(false)}>GAMES</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          </nav>
          <button className="nav-cta" onClick={goToGames}>EXPLORE GAMES <ArrowUpRight size={15}/></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X/> : <Menu/>}
          </button>
        </header>

        <main>
          <section className="hero" id="home">
            <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
            <div className="hero-content">
              <div className="eyebrow"><span className="pulse-dot" /> INDEPENDENT GAME CREW <span className="eyebrow-line" /></div>
              <h1>BUILT TO<br/><em>PLAY</em><span className="outline-word"> DIFFERENT.</span></h1>
              <p className="hero-desc">Big ideas. Wild worlds. Unforgettable games.<br/>Welcome to the playground of VAMGAKS.</p>
              <div className="hero-actions">
                <button className="primary-btn" onClick={goToGames}>EXPLORE OUR GAMES <ArrowUpRight size={17}/></button>
                <a className="text-link" href="#about">MEET VAMGAKS <ArrowDownRight size={16}/></a>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="visual-ring ring-one"/><div className="visual-ring ring-two"/>
              <div className="hero-glow"/>
              <div className="hero-dino">🦖</div>
              <div className="floating-label label-top"><span>VAMGAKS</span><b>EST. 2026</b></div>
              <div className="floating-label label-bottom"><Zap size={14}/><span>NO LIMITS. JUST PLAY.</span></div>
              <div className="crosshair cross-one">+</div><div className="crosshair cross-two">+</div>
            </div>
            <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><div className="scroll-line"/></div>
            <div className="hero-index">01 / 03</div>
          </section>

          <section className="games-section" id="games">
            <div className="section-heading">
              <div><div className="eyebrow"><span className="pulse-dot"/> THE LINEUP</div><h2>OUR <em>GAMES.</em></h2></div>
              <p>Five worlds. Five different kinds of fun.<br/>And this is only the beginning.</p>
            </div>
            <div className="games-grid">
              {games.map((game) => (
                <article className={`game-card ${game.color}`} key={game.number} onClick={() => setSelected(game)}>
                  <div className={`game-art art-${game.art}`}>
                    <div className="art-grid"/>
                    <span className="art-number">{game.number}</span>
                    <div className="art-symbol">{game.icon}</div>
                    <div className="art-stamp">V / G</div>
                    <div className="art-scan"/>
                  </div>
                  <div className="game-info">
                    <div className="game-tag">{game.tag}</div>
                    <div className="game-title-row"><h3>{game.name}</h3><button className="round-arrow" aria-label={`View ${game.name}`}><ArrowUpRight size={18}/></button></div>
                  </div>
                </article>
              ))}
            </div>
            <div className="more-games"><span className="more-icon"><Sparkles size={17}/></span><span>MORE WORLDS ARE IN THE WORKS.</span><b>STAY TUNED ↗</b></div>
          </section>

          <section className="about-section" id="about">
            <div className="about-left">
              <div className="eyebrow"><span className="pulse-dot"/> WHO WE ARE</div>
              <h2>SEVEN MINDS.<br/><em>ONE</em> CREW.</h2>
            </div>
            <div className="about-right">
              <p>VAMGAKS is a team brought together by imagination, curiosity and a love for making games. We're here to turn ideas into experiences worth playing.</p>
              <div className="team-strip">
                {["V","A","M","G","A","K","S"].map((letter, i) => <span key={i}>{letter}</span>)}
              </div>
              <div className="team-caption">VIDHUR · ASHWANTH · MISHIKA · GAUTHAM · ABISHEK · KRITHIK · SAI LAKSHAN</div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <a className="footer-brand" href="#home">VAMGAKS<span>®</span></a>
          <span>BUILT WITH IMAGINATION. POWERED BY PLAY.</span>
          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </footer>
      </div>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}>
        <div className="game-modal" onClick={e => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelected(null)}><X/></button>
          <div className={`modal-art art-${selected.art}`}><span>{selected.icon}</span></div>
          <div className="game-tag">{selected.tag}</div>
          <h2>{selected.name}</h2>
          <p>{selected.description}</p>
          <div className="coming-soon"><span className="pulse-dot"/> MORE DETAILS COMING SOON</div>
        </div>
      </div>}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

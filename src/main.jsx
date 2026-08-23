import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import "./styles.css";

const games = [
  {
    title: "Mine Build Defeat",
    kicker: "Voxel survival • Three.js",
    description:
      "A Minecraft-inspired survival and building game with mining, crafting, a boss fight, and an AI helper.",
    play: "https://riodebajyoti.github.io/mine_build_defeat/",
    repo: "https://github.com/riodebajyoti/mine_build_defeat",
    icon: "⛏️",
    tags: ["Three.js", "Building", "AI Helper"],
    tone: "emerald",
  },
  {
    title: "Star Dash",
    kicker: "Platformer • Canvas",
    description:
      "A colorful side-scrolling platformer with stars, enemies, power-ups, hazards, jumping, and multiple levels.",
    play: "https://riodebajyoti.github.io/star_dash/",
    repo: "https://github.com/riodebajyoti/star_dash",
    icon: "⭐",
    tags: ["Platformer", "Canvas", "Power-ups"],
    tone: "sky",
  },
  {
    title: "Datta Cars",
    kicker: "Driving game • Web",
    description:
      "A driving-game project built around traffic, roads, cars, signals, and arcade-style action.",
    play: "https://riodebajyoti.github.io/datta_cars-/",
    repo: "https://github.com/riodebajyoti/datta_cars-",
    icon: "🏎️",
    tags: ["Driving", "Traffic", "Game Design"],
    tone: "amber",
  },
];

const floatingBits = ["</>", "♫", "★", "01", "⚡", "◆"];

function Pill({ children }) {
  return <span className="pill">{children}</span>;
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function GameCard({ game, index }) {
  return (
    <motion.article
      className={`game-card ${game.tone}`}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -8 }}
    >
      <div className="game-card-top">
        <motion.div
          className="game-icon"
          whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
          transition={{ duration: 0.45 }}
        >
          {game.icon}
        </motion.div>
        <span className="game-index">0{index + 1}</span>
      </div>

      <p className="eyebrow">{game.kicker}</p>
      <h3>{game.title}</h3>
      <p className="game-description">{game.description}</p>

      <div className="tag-row">
        {game.tags.map((tag) => <Pill key={tag}>{tag}</Pill>)}
      </div>

      <div className="card-actions">
        <a className="button primary small" href={game.play} target="_blank" rel="noreferrer">
          {game.title === "Datta Cars" ? "View project" : "Play game"} <Arrow />
        </a>
        <a className="text-link" href={game.repo} target="_blank" rel="noreferrer">
          GitHub <Arrow />
        </a>
      </div>
    </motion.article>
  );
}

function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const heroY = useTransform(scrollYProgress, [0, 0.45], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0.25]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      <header className="nav-wrap">
        <nav className="nav">
          <a href="#top" className="brand" aria-label="Rio home">
            <span className="brand-mark">R</span>
            <span>RIO<span className="brand-dot">.</span></span>
          </a>

          <div className="desktop-links">
            <a href="#games">Games</a>
            <a href="#about">About</a>
            <a href="#music">Music</a>
            <a className="nav-cta" href="https://github.com/riodebajyoti" target="_blank" rel="noreferrer">
              GitHub <Arrow />
            </a>
          </div>

          <button
            className="menu-button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <a href="#games" onClick={() => setMenuOpen(false)}>Games</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#music" onClick={() => setMenuOpen(false)}>Music</a>
              <a href="https://github.com/riodebajyoti" target="_blank" rel="noreferrer">GitHub ↗</a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="hero-grid-bg" />
          <motion.div className="hero-copy" style={{ y: heroY, opacity: heroOpacity }}>
            <motion.div
              className="status-badge"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="status-dot" />
              Grade 5 creator • Building on the web
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              I build <span className="gradient-text">games</span>,
              <br />
              code ideas & make <span className="outline-text">music.</span>
            </motion.h1>

            <motion.p
              className="hero-lede"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.6 }}
            >
              Hi, I’m Rio. I turn ideas into playable projects—from voxel worlds
              and platformers to driving games—and I keep learning by shipping.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.6 }}
            >
              <a className="button primary" href="#games">Explore my games ↓</a>
              <a className="button ghost" href="https://github.com/riodebajyoti" target="_blank" rel="noreferrer">
                View GitHub <Arrow />
              </a>
            </motion.div>

            <div className="mini-stats">
              <div><strong>3</strong><span>games built</span></div>
              <div><strong>∞</strong><span>ideas to try</span></div>
              <div><strong>1</strong><span>creator mindset</span></div>
            </div>
          </motion.div>

          <motion.div
            className="hero-orbit"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.8 }}
          >
            <div className="orbit-core">
              <div className="pixel-face">
                <span className="eye" />
                <span className="eye" />
                <span className="mouth" />
              </div>
              <p>CREATE<br/>PLAY<br/>REPEAT</p>
            </div>
            <motion.div className="orbit-ring ring-one" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }} />
            <motion.div className="orbit-ring ring-two" animate={{ rotate: -360 }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }} />
            {floatingBits.map((bit, i) => (
              <motion.span
                key={bit}
                className={`floating-bit bit-${i + 1}`}
                animate={{ y: [0, -10, 0], rotate: [0, i % 2 ? 7 : -7, 0] }}
                transition={{ duration: 3 + i * 0.25, repeat: Infinity, ease: "easeInOut" }}
              >
                {bit}
              </motion.span>
            ))}
          </motion.div>
        </section>

        <section id="games" className="section projects-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected builds</p>
              <h2>Games I’ve made</h2>
            </div>
            <p className="section-copy">
              Each project taught me something different: world building, movement,
              game rules, UI, debugging, and turning an idea into something playable.
            </p>
          </div>

          <div className="game-grid">
            {games.map((game, index) => <GameCard key={game.title} game={game} index={index} />)}
          </div>
        </section>

        <section id="about" className="section about-section">
          <motion.div
            className="bento bento-main"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="eyebrow">About me</p>
            <h2>I learn by making real things.</h2>
            <p>
              I’m a Grade 5 student who likes game development, coding, design, and music.
              I don’t just keep ideas in a notebook—I try to turn them into projects people
              can actually use and play.
            </p>
            <div className="skill-cloud">
              {["JavaScript", "HTML/CSS", "Three.js", "Game Design", "GitHub", "Music"].map((x) => <Pill key={x}>{x}</Pill>)}
            </div>
          </motion.div>

          <motion.div
            className="bento bento-shirt"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <div className="shirt-art">R<span>★</span></div>
            <div>
              <p className="eyebrow">Beyond the screen</p>
              <h3>I printed my own T-shirt design.</h3>
              <p>I like taking digital ideas and turning them into real-world creations too.</p>
            </div>
          </motion.div>

          <motion.div
            className="bento bento-code"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
          >
            <div className="terminal-dots"><i/><i/><i/></div>
            <code>
              <span>const</span> creator = {"{"}<br/>
              &nbsp;&nbsp;curious: <b>true</b>,<br/>
              &nbsp;&nbsp;games: <b>3</b>,<br/>
              &nbsp;&nbsp;nextIdea: <em>"loading..."</em><br/>
              {"}"};
            </code>
          </motion.div>
        </section>

        <section id="music" className="section music-section">
          <motion.div
            className="music-panel"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
          >
            <div className="music-copy">
              <p className="eyebrow">Music + code</p>
              <h2>Not everything I create has pixels.</h2>
              <p>
                I make music too. Games and music have something in common: timing,
                rhythm, patterns, emotion, and lots of practice.
              </p>
            </div>

            <div className="equalizer" aria-hidden="true">
              {[28, 56, 38, 74, 48, 88, 62, 42, 78, 34, 54, 68].map((h, i) => (
                <motion.span
                  key={i}
                  style={{ height: `${h}%` }}
                  animate={{ scaleY: [0.45, 1, 0.58, 0.82] }}
                  transition={{ duration: 1.2 + (i % 4) * 0.22, repeat: Infinity, repeatType: "mirror" }}
                />
              ))}
            </div>
          </motion.div>
        </section>

        <section className="section closing-section">
          <motion.div
            className="closing-card"
            whileInView={{ opacity: [0, 1], y: [24, 0] }}
            viewport={{ once: true }}
          >
            <p className="eyebrow">What’s next?</p>
            <h2>Keep building. Keep learning.</h2>
            <p>See the code, follow the updates, or get in touch about what I create next.</p>
            <div className="closing-actions">
              <a className="button primary" href="mailto:rio@riodatta.com">
                Email me
              </a>
              <a className="button ghost" href="https://github.com/riodebajyoti" target="_blank" rel="noreferrer">
                Open my GitHub <Arrow />
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="footer">
        <div className="brand"><span className="brand-mark">R</span><span>RIO<span className="brand-dot">.</span></span></div>
        <a href="mailto:rio@riodatta.com">rio@riodatta.com</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

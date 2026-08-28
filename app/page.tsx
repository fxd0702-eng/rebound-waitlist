import WaitlistForm from "@/components/WaitlistForm";

function Logo() {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-label="Rebound" role="img">
      <circle cx="46" cy="56" r="25" stroke="var(--coral)" strokeWidth="9" />
      <path d="M28 74 L76 26" stroke="var(--coral)" strokeWidth="9" strokeLinecap="round" />
      <path d="M60 26 H76 V42" stroke="var(--coral)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="wrap nav-inner">
          <div className="brand">
            <Logo />
            <span>REB<span className="s">Ø</span>UND</span>
          </div>
          <a className="btn" href="#join">Join the waitlist</a>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">💔 Freshly single? You&apos;re early.</span>
            <h1 className="h1">Your ex isn&apos;t coming back. <span className="coral">We checked.</span></h1>
            <p className="hero-sub">
              The dating app made for people who <span className="serif">just</span> got out of something.
              Meet someone in the same chapter — no overthinking, no pressure.
            </p>
          </div>
          <div id="join">
            <WaitlistForm variant="light" />
          </div>
        </div>
      </header>

      {/* SAME CHAPTER */}
      <section className="block">
        <div className="wrap">
          <div className="chapter">
            <div>
              <span className="kicker" style={{ color: "var(--coral)" }}>The difference</span>
              <h2>Dating apps match people.<br /><span className="serif">Rebound</span> matches people in the same chapter.</h2>
              <p>
                On other apps, you never know what the other person wants. Here, everyone just went through
                the same thing — and says so up front. Instant common ground, from the very first message.
              </p>
            </div>
            <div className="match-demo" aria-hidden="true">
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.6)", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>
                Same chapter
              </div>
              <div className="pct" style={{ margin: "8px 0 14px" }}>92%</div>
              <div className="row"><span>You</span><span>12 days single</span></div>
              <div className="row"><span>Sarah</span><span>16 days single</span></div>
              <div className="row"><span>Both looking for</span><span>🔥 Rebound</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap center">
          <span className="kicker">Why it&apos;s different</span>
          <h2 className="h2">Clear intentions. Zero games.</h2>
          <div className="cards" style={{ textAlign: "left" }}>
            <div className="card">
              <div className="ico">🟢</div>
              <h3>Recently single only</h3>
              <p>Everyone here just came out of a relationship. Same headspace, same energy.</p>
            </div>
            <div className="card">
              <div className="ico">🔥</div>
              <h3>Rebound compatibility</h3>
              <p>Matched on intentions and where you&apos;re at — not just a photo and a distance.</p>
            </div>
            <div className="card">
              <div className="ico">😈</div>
              <h3>No Expectations mode</h3>
              <p>Say exactly what you want. No mixed signals, no wasted time, no drama.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CITY */}
      <section className="block center" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="city"><span className="dot" /> Launching first in Toronto</div>
          <p className="lead">We&apos;re opening city by city so it&apos;s never empty. Join now and help us open yours next.</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-final">
            <h2>Your next chapter starts here.</h2>
            <p>No judgment. You said you&apos;re taking time to heal — and you&apos;re already here. Same.</p>
            <WaitlistForm variant="onDark" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site">
        <div className="wrap foot-row">
          <div className="brand"><Logo /> <span>REB<span className="s">Ø</span>UND</span></div>
          <div>© {new Date().getFullYear()} Rebound · Your next chapter · 18+</div>
        </div>
      </footer>
    </>
  );
}

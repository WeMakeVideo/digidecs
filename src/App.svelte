<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  gsap.registerPlugin(ScrollTrigger);

  const services = [
    {
      icon: '▶',
      title: 'Video Content',
      desc: 'Cinematic promos, animated loops, and motion-led campaigns that stop guests in their tracks.'
    },
    {
      icon: '⬡',
      title: 'Interactive Holes',
      desc: 'Reactive display moments that turn each hole into a theatrical experience guests remember.'
    },
    {
      icon: '◈',
      title: 'Seasonal Campaigns',
      desc: 'Halloween takeovers, Christmas spectacles, Easter hunts — fresh content every season, on schedule.'
    },
    {
      icon: '◎',
      title: 'Branded Screens',
      desc: 'Welcome screens, menus, upsells, and event graphics that look like a proper creative team made them.'
    },
    {
      icon: '⟳',
      title: 'Monthly Updates',
      desc: 'A rolling subscription keeps every screen current. No stale loops. No last-minute scrambles.'
    },
    {
      icon: '✦',
      title: 'Custom Retainers',
      desc: 'For venues that want ongoing creative direction and a dedicated digital display partner.'
    }
  ];

  const clients = ['Parkdean Resorts', 'Putt Putt', 'Adventure Golf', 'Flip Out', 'Golf Fang'];

  let heroImg;
  let navEl;
  let taglineEl;
  let ctaEl;
  let serviceCards = [];

  onMount(() => {
    // Nav
    gsap.fromTo(navEl, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' });

    // Hero image - subtle float
    gsap.to(heroImg, {
      y: -18,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Neon portal pulse on the glow rings
    gsap.to('.portal-ring-1', {
      opacity: 0.5,
      scale: 1.03,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
    gsap.to('.portal-ring-2', {
      opacity: 0.3,
      scale: 1.06,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 0.5
    });

    // Hero text stagger
    gsap.fromTo('.hero-line', 
      { y: 60, opacity: 0, skewX: -3 }, 
      { y: 0, opacity: 1, skewX: 0, duration: 1, stagger: 0.12, ease: 'power4.out', delay: 0.3 }
    );

    gsap.fromTo('.hero-sub', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.9 }
    );

    gsap.fromTo('.hero-ctas', 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 1.1 }
    );

    // Scroll-triggered service cards
    serviceCards.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(card,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 88%' },
          delay: (i % 3) * 0.1
        }
      );
    });

    // Section headings
    gsap.utils.toArray('.reveal-heading').forEach(el => {
      gsap.fromTo(el,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' } }
      );
    });

    // Scan line ticker
    gsap.to('.ticker-inner', {
      x: '-50%',
      duration: 22,
      repeat: -1,
      ease: 'none'
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  });

  function handleCardHover(e, enter) {
    gsap.to(e.currentTarget, {
      y: enter ? -6 : 0,
      scale: enter ? 1.02 : 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  }
</script>

<svelte:head>
  <title>DigiDecs — Digital Display Content for Venues</title>
  <meta name="description" content="DigiDecs creates video content, interactive holes, and branded screen experiences for venues. Subscription content for digital displays." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;700&display=swap" rel="stylesheet" />
</svelte:head>

<div class="site">

  <!-- NAV -->
  <nav bind:this={navEl}>
    <div class="nav-inner">
      <div class="logo">digi<span>decs</span><sup>™</sup></div>
      <div class="nav-links">
        <a href="#services">Services</a>
        <a href="#work">Work</a>
        <a href="#contact" class="nav-cta">Get in touch</a>
      </div>
    </div>
  </nav>

  <!-- HERO -->
  <section class="hero">
    <div class="hero-bg">
      <div class="portal-ring portal-ring-1"></div>
      <div class="portal-ring portal-ring-2"></div>
      <div class="hero-vignette"></div>
    </div>

    <div class="hero-image-wrap" bind:this={heroImg}>
      <img src="/hero.png" alt="DigiDecs — dramatic venue display content" class="hero-img" />
    </div>

    <div class="hero-content">
      <div class="hero-eyebrow">As seen in Parkdean Resorts</div>
      <h1>
        <span class="hero-line">Your screens.</span>
        <span class="hero-line accent-line">Alive.</span>
      </h1>
      <p class="hero-sub">
        We create video content, interactive hole experiences, and branded display graphics 
        for venues — on a subscription that keeps every screen spectacular, every month.
      </p>
      <div class="hero-ctas">
        <a href="#contact" class="btn-primary">Start a subscription</a>
        <a href="#services" class="btn-ghost">See what we do</a>
      </div>
    </div>

    <div class="hero-scroll-hint">
      <span>Scroll</span>
      <div class="scroll-line"></div>
    </div>
  </section>

  <!-- TICKER -->
  <div class="ticker">
    <div class="ticker-inner">
      {#each Array(2) as _}
        <span>Video Content</span>
        <span class="ticker-dot">✦</span>
        <span>Interactive Holes</span>
        <span class="ticker-dot">✦</span>
        <span>Seasonal Campaigns</span>
        <span class="ticker-dot">✦</span>
        <span>Branded Screens</span>
        <span class="ticker-dot">✦</span>
        <span>Monthly Updates</span>
        <span class="ticker-dot">✦</span>
        <span>Motion Graphics</span>
        <span class="ticker-dot">✦</span>
        <span>Event Promos</span>
        <span class="ticker-dot">✦</span>
        <span>Welcome Screens</span>
        <span class="ticker-dot">✦</span>
      {/each}
    </div>
  </div>

  <!-- INTRO STATEMENT -->
  <section class="statement-section">
    <div class="container">
      <p class="statement reveal-heading">
        Most venue screens are showing the same tired loop they set up two years ago. 
        <strong>DigiDecs fixes that.</strong>
      </p>
    </div>
  </section>

  <!-- SERVICES -->
  <section class="services-section" id="services">
    <div class="container">
      <div class="section-label reveal-heading">What we do</div>
      <h2 class="section-heading reveal-heading">
        Content that makes<br /><em>venues feel designed.</em>
      </h2>

      <div class="services-grid">
        {#each services as svc, i}
          <!-- svelte-ignore a11y-no-static-element-interactions -->
          <div 
            class="service-card"
            bind:this={serviceCards[i]}
            on:mouseenter={(e) => handleCardHover(e, true)}
            on:mouseleave={(e) => handleCardHover(e, false)}
          >
            <div class="svc-icon">{svc.icon}</div>
            <h3>{svc.title}</h3>
            <p>{svc.desc}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- SPLIT FEATURE -->
  <section class="feature-section" id="work">
    <div class="container">
      <div class="feature-split">
        <div class="feature-copy">
          <div class="section-label reveal-heading">The DigiDecs difference</div>
          <h2 class="section-heading reveal-heading">
            Not a one-off.<br /><em>An ongoing relationship.</em>
          </h2>
          <p class="reveal-heading">
            Forget briefing an agency every time something changes. DigiDecs works as your 
            always-on creative partner — updating screens for seasons, offers, events, and 
            everything in between.
          </p>
          <ul class="feature-list">
            <li class="reveal-heading"><span>✦</span> Seasonal campaigns built and swapped automatically</li>
            <li class="reveal-heading"><span>✦</span> Fast-turnaround updates for promotions and events</li>
            <li class="reveal-heading"><span>✦</span> Consistent brand presence across every screen</li>
            <li class="reveal-heading"><span>✦</span> Interactive and motion content as standard</li>
          </ul>
          <div class="reveal-heading">
            <a href="#contact" class="btn-primary">Talk to us about your venue</a>
          </div>
        </div>

        <div class="feature-visual reveal-heading">
          <div class="screen-mockup">
            <div class="sm-label">Live content · Updated this week</div>
            <div class="sm-campaign">
              <div class="sm-tag">Campaign</div>
              <div class="sm-title">Easter<br />Spectacular</div>
              <div class="sm-tags">
                <span>Motion</span>
                <span>Branded</span>
                <span>Interactive</span>
              </div>
            </div>
            <div class="sm-queue">
              <div class="sm-queue-label">Queue</div>
              <div class="sm-queue-item">
                <div class="sq-dot cyan"></div>
                <span>School holiday welcome screens</span>
              </div>
              <div class="sm-queue-item">
                <div class="sq-dot magenta"></div>
                <span>2-for-1 Tuesday promo</span>
              </div>
              <div class="sm-queue-item">
                <div class="sq-dot orange"></div>
                <span>Birthday package upsell</span>
              </div>
              <div class="sm-queue-item">
                <div class="sq-dot cyan"></div>
                <span>Halloween takeover — Oct</span>
              </div>
            </div>
          </div>
          <div class="feature-glow"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- PLANS -->
  <section class="plans-section">
    <div class="container">
      <div class="section-label reveal-heading">Pricing</div>
      <h2 class="section-heading reveal-heading">Simple subscriptions.<br /><em>No surprises.</em></h2>
      <div class="plans-grid">
        <div class="plan reveal-heading">
          <div class="plan-tier">Refresh</div>
          <div class="plan-price">Monthly subscription</div>
          <p>Regular branded graphics and content updates for venues that want polished, current screens.</p>
          <ul>
            <li>Branded screen graphics</li>
            <li>Regular content swaps</li>
            <li>Promotions & events</li>
            <li>Fast-turnaround updates</li>
          </ul>
          <a href="#contact" class="plan-btn">Get started</a>
        </div>
        <div class="plan plan-featured reveal-heading">
          <div class="plan-badge">Most popular</div>
          <div class="plan-tier">Showtime</div>
          <div class="plan-price">Subscription + motion</div>
          <p>Everything in Refresh, plus animated content and motion-led campaigns for a cinematic presence.</p>
          <ul>
            <li>Everything in Refresh</li>
            <li>Animated promos</li>
            <li>Motion-led campaigns</li>
            <li>Launch & event content</li>
          </ul>
          <a href="#contact" class="plan-btn plan-btn-accent">Get started</a>
        </div>
        <div class="plan reveal-heading">
          <div class="plan-tier">Interactive</div>
          <div class="plan-price">Custom retainer</div>
          <p>For venues that want reactive moments, display spectacle, and attraction-style digital content.</p>
          <ul>
            <li>Interactive display concepts</li>
            <li>Attraction-style moments</li>
            <li>Playable / reactive visuals</li>
            <li>Ongoing creative direction</li>
          </ul>
          <a href="#contact" class="plan-btn">Let's talk</a>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-section" id="contact">
    <div class="container">
      <div class="cta-box reveal-heading">
        <div class="cta-image-side">
          <img src="/hero.png" alt="DigiDecs" class="cta-img" />
          <div class="cta-img-overlay"></div>
        </div>
        <div class="cta-copy-side">
          <div class="section-label">As seen in Parkdean Resorts</div>
          <h2>Ready to make your screens spectacular?</h2>
          <p>Tell us about your venue and we'll put together a content plan that fits.</p>
          <div class="cta-actions">
            <a href="mailto:hello@digidecs.co.uk" class="btn-primary">hello@digidecs.co.uk</a>
            <a href="mailto:hello@digidecs.co.uk" class="btn-ghost">Book a demo call</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer>
    <div class="container footer-inner">
      <div class="logo">digi<span>decs</span><sup>™</sup></div>
      <p>Keeping your digital displays updated with easy, custom &amp; branded content.</p>
      <p class="footer-small">© 2025 DigiDecs. As seen in Parkdean Resorts.</p>
    </div>
  </footer>

</div>

<style>
  :global(*) { box-sizing: border-box; margin: 0; padding: 0; }

  :global(html) {
    scroll-behavior: smooth;
    background: #080808;
  }

  :global(body) {
    font-family: 'DM Sans', sans-serif;
    background: #080808;
    color: #f0ede8;
    overflow-x: hidden;
  }

  /* ── CSS VARS ── */
  .site {
    --cyan: #00e5ff;
    --magenta: #ff2d9b;
    --orange: #ff6b1a;
    --dark: #080808;
    --dark-2: #0f0f0f;
    --dark-3: #161616;
    --border: rgba(255,255,255,0.08);
    --text: #f0ede8;
    --muted: rgba(240,237,232,0.55);
  }

  /* ── NAV ── */
  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    padding: 20px 40px;
    background: linear-gradient(to bottom, rgba(8,8,8,0.95) 0%, transparent 100%);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .nav-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .logo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2rem;
    letter-spacing: 0.05em;
    color: var(--text);
  }
  .logo span { color: var(--orange); }
  .logo sup { font-size: 0.55rem; vertical-align: super; color: var(--muted); font-family: 'DM Sans', sans-serif; }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 32px;
  }

  .nav-links a {
    color: var(--muted);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--text); }

  .nav-cta {
    color: var(--text) !important;
    border: 1px solid var(--border);
    padding: 10px 20px;
    border-radius: 4px;
    background: rgba(255,255,255,0.06) !important;
    transition: background 0.2s, border-color 0.2s !important;
  }
  .nav-cta:hover {
    background: rgba(255,255,255,0.12) !important;
    border-color: rgba(255,255,255,0.18) !important;
  }

  /* ── HERO ── */
  .hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: flex-end;
    overflow: hidden;
    background: #060608;
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .portal-ring {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 2px solid;
  }

  .portal-ring-1 {
    width: 70vmin;
    height: 70vmin;
    border-color: var(--cyan);
    box-shadow: 0 0 60px var(--cyan), inset 0 0 60px rgba(0,229,255,0.05);
    opacity: 0.7;
  }

  .portal-ring-2 {
    width: 85vmin;
    height: 85vmin;
    border-color: var(--magenta);
    box-shadow: 0 0 80px var(--magenta), inset 0 0 80px rgba(255,45,155,0.04);
    opacity: 0.35;
  }

  .hero-vignette {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse at center top, transparent 20%, rgba(6,6,8,0.5) 70%),
      linear-gradient(to bottom, transparent 30%, rgba(6,6,8,0.85) 80%, #060608 100%),
      linear-gradient(to right, rgba(6,6,8,0.6) 0%, transparent 30%, transparent 70%, rgba(6,6,8,0.6) 100%);
  }

  .hero-image-wrap {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .hero-img {
    width: 100%;
    max-width: 700px;
    height: 100%;
    max-height: 95vh;
    object-fit: contain;
    object-position: center top;
    filter: drop-shadow(0 0 80px rgba(0,229,255,0.2)) drop-shadow(0 0 120px rgba(255,45,155,0.1));
  }

  .hero-content {
    position: relative;
    z-index: 10;
    padding: 0 40px 100px;
    max-width: 700px;
  }

  .hero-eyebrow {
    display: inline-block;
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--cyan);
    border: 1px solid rgba(0,229,255,0.3);
    padding: 8px 16px;
    border-radius: 3px;
    margin-bottom: 24px;
    background: rgba(0,229,255,0.06);
  }

  h1 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(5rem, 12vw, 11rem);
    line-height: 0.9;
    letter-spacing: 0.02em;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    margin-bottom: 28px;
  }

  .hero-line {
    display: block;
  }

  .accent-line {
    color: transparent;
    -webkit-text-stroke: 2px var(--cyan);
    text-shadow: 0 0 40px rgba(0,229,255,0.5);
  }

  .hero-sub {
    font-size: 1.1rem;
    color: var(--muted);
    line-height: 1.7;
    max-width: 38rem;
    margin-bottom: 36px;
  }

  .hero-ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }

  .hero-scroll-hint {
    position: absolute;
    bottom: 36px;
    right: 40px;
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 10;
    color: var(--muted);
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  .scroll-line {
    width: 40px;
    height: 1px;
    background: var(--muted);
  }

  /* ── BUTTONS ── */
  .btn-primary {
    display: inline-flex;
    align-items: center;
    padding: 16px 28px;
    background: var(--cyan);
    color: #080808;
    font-weight: 700;
    font-size: 0.9rem;
    letter-spacing: 0.05em;
    text-decoration: none;
    border-radius: 4px;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 40px rgba(0,229,255,0.35);
  }

  .btn-ghost {
    display: inline-flex;
    align-items: center;
    padding: 16px 28px;
    background: transparent;
    color: var(--text);
    font-weight: 500;
    font-size: 0.9rem;
    letter-spacing: 0.05em;
    text-decoration: none;
    border: 1px solid var(--border);
    border-radius: 4px;
    transition: border-color 0.2s, background 0.2s;
  }
  .btn-ghost:hover {
    border-color: rgba(255,255,255,0.25);
    background: rgba(255,255,255,0.05);
  }

  /* ── TICKER ── */
  .ticker {
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: var(--dark-2);
    overflow: hidden;
    padding: 14px 0;
    white-space: nowrap;
  }

  .ticker-inner {
    display: inline-flex;
    gap: 0;
    will-change: transform;
  }

  .ticker-inner span {
    padding: 0 24px;
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .ticker-dot { color: var(--cyan) !important; }

  /* ── SHARED ── */
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
  }

  .section-label {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--cyan);
    margin-bottom: 16px;
  }

  .section-heading {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(3rem, 6vw, 5.5rem);
    line-height: 0.95;
    letter-spacing: 0.02em;
    margin-bottom: 48px;
  }

  .section-heading em {
    font-style: normal;
    color: transparent;
    -webkit-text-stroke: 1.5px var(--text);
  }

  /* ── STATEMENT ── */
  .statement-section {
    padding: 100px 0;
    border-bottom: 1px solid var(--border);
  }

  .statement {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(1.8rem, 4vw, 3.2rem);
    letter-spacing: 0.02em;
    line-height: 1.2;
    color: var(--muted);
    max-width: 900px;
  }

  .statement strong {
    color: var(--text);
  }

  /* ── SERVICES ── */
  .services-section {
    padding: 120px 0;
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    border: 1px solid var(--border);
  }

  .service-card {
    padding: 40px 36px;
    border-right: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: var(--dark-2);
    cursor: default;
    transition: background 0.3s;
  }

  .service-card:hover { background: var(--dark-3); }

  .svc-icon {
    font-size: 1.4rem;
    color: var(--cyan);
    margin-bottom: 20px;
    display: block;
  }

  .service-card h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 1.6rem;
    letter-spacing: 0.04em;
    margin-bottom: 12px;
    color: var(--text);
  }

  .service-card p {
    font-size: 0.9rem;
    color: var(--muted);
    line-height: 1.7;
  }

  /* ── FEATURE SPLIT ── */
  .feature-section {
    padding: 120px 0;
    border-top: 1px solid var(--border);
  }

  .feature-split {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }

  .feature-copy p {
    color: var(--muted);
    line-height: 1.75;
    font-size: 1rem;
    margin-bottom: 32px;
  }

  .feature-list {
    list-style: none;
    display: grid;
    gap: 14px;
    margin-bottom: 40px;
  }

  .feature-list li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 0.95rem;
    color: var(--muted);
  }

  .feature-list li span { color: var(--cyan); flex-shrink: 0; }

  .feature-visual {
    position: relative;
  }

  .feature-glow {
    position: absolute;
    inset: -40px;
    background: radial-gradient(circle at center, rgba(0,229,255,0.06), transparent 70%);
    pointer-events: none;
    z-index: -1;
  }

  .screen-mockup {
    background: var(--dark-3);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 28px;
    position: relative;
    overflow: hidden;
  }

  .screen-mockup::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--cyan), var(--magenta));
  }

  .sm-label {
    font-size: 0.72rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 20px;
  }

  .sm-campaign {
    background: linear-gradient(135deg, rgba(0,229,255,0.12), rgba(255,45,155,0.08));
    border: 1px solid rgba(0,229,255,0.15);
    border-radius: 8px;
    padding: 24px;
    margin-bottom: 20px;
  }

  .sm-tag {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: var(--cyan);
    margin-bottom: 10px;
  }

  .sm-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2.8rem;
    line-height: 0.9;
    letter-spacing: 0.04em;
    margin-bottom: 16px;
  }

  .sm-tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .sm-tags span {
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    padding: 5px 10px;
    border: 1px solid var(--border);
    border-radius: 3px;
    color: var(--muted);
    text-transform: uppercase;
  }

  .sm-queue { }
  .sm-queue-label {
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: var(--muted);
    margin-bottom: 12px;
  }

  .sm-queue-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid var(--border);
    font-size: 0.88rem;
    color: rgba(240,237,232,0.8);
  }

  .sq-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .sq-dot.cyan { background: var(--cyan); }
  .sq-dot.magenta { background: var(--magenta); }
  .sq-dot.orange { background: var(--orange); }

  /* ── PLANS ── */
  .plans-section {
    padding: 120px 0;
    border-top: 1px solid var(--border);
    background: var(--dark-2);
  }

  .plans-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    border: 1px solid var(--border);
  }

  .plan {
    padding: 44px 36px;
    background: var(--dark-2);
    border-right: 1px solid var(--border);
    position: relative;
  }

  .plan-featured {
    background: var(--dark-3);
  }

  .plan-featured::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--cyan), var(--magenta));
  }

  .plan-badge {
    display: inline-block;
    font-size: 0.7rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--cyan);
    border: 1px solid rgba(0,229,255,0.3);
    padding: 5px 12px;
    border-radius: 3px;
    margin-bottom: 20px;
    background: rgba(0,229,255,0.06);
  }

  .plan-tier {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 2.2rem;
    letter-spacing: 0.04em;
    margin-bottom: 4px;
  }

  .plan-price {
    font-size: 0.82rem;
    color: var(--muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 20px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--border);
  }

  .plan p {
    color: var(--muted);
    font-size: 0.9rem;
    line-height: 1.65;
    margin-bottom: 24px;
  }

  .plan ul {
    list-style: none;
    display: grid;
    gap: 10px;
    margin-bottom: 36px;
  }

  .plan li {
    font-size: 0.88rem;
    color: rgba(240,237,232,0.8);
    padding-left: 16px;
    position: relative;
  }

  .plan li::before {
    content: '—';
    position: absolute;
    left: 0;
    color: var(--cyan);
    font-size: 0.75rem;
  }

  .plan-btn {
    display: inline-flex;
    align-items: center;
    padding: 13px 24px;
    background: transparent;
    color: var(--text);
    font-weight: 500;
    font-size: 0.88rem;
    text-decoration: none;
    border: 1px solid var(--border);
    border-radius: 4px;
    transition: all 0.2s;
    letter-spacing: 0.04em;
  }
  .plan-btn:hover { border-color: rgba(255,255,255,0.25); background: rgba(255,255,255,0.05); }

  .plan-btn-accent {
    background: var(--cyan);
    color: #080808;
    border-color: var(--cyan);
    font-weight: 700;
  }
  .plan-btn-accent:hover { box-shadow: 0 8px 30px rgba(0,229,255,0.3); background: var(--cyan) !important; }

  /* ── CTA ── */
  .cta-section {
    padding: 120px 0;
    border-top: 1px solid var(--border);
  }

  .cta-box {
    display: grid;
    grid-template-columns: 0.7fr 1fr;
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    background: var(--dark-3);
  }

  .cta-image-side {
    position: relative;
    min-height: 480px;
    overflow: hidden;
  }

  .cta-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
  }

  .cta-img-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, transparent 60%, var(--dark-3) 100%);
  }

  .cta-copy-side {
    padding: 60px 56px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
  }

  .cta-copy-side .section-label { margin-bottom: 4px; }

  .cta-copy-side h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2.4rem, 4vw, 3.8rem);
    line-height: 1;
    letter-spacing: 0.02em;
  }

  .cta-copy-side p {
    color: var(--muted);
    font-size: 1rem;
    line-height: 1.7;
    max-width: 36rem;
  }

  .cta-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 8px;
  }

  /* ── FOOTER ── */
  footer {
    border-top: 1px solid var(--border);
    padding: 60px 0;
    background: var(--dark);
  }

  .footer-inner {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  footer p {
    color: var(--muted);
    font-size: 0.9rem;
    max-width: 40rem;
  }

  .footer-small { font-size: 0.78rem !important; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .feature-split { grid-template-columns: 1fr; gap: 60px; }
    .services-grid, .plans-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 768px) {
    nav { padding: 16px 20px; }
    .nav-links a:not(.nav-cta) { display: none; }
    .hero-content { padding: 0 20px 80px; }
    .container { padding: 0 20px; }
    .services-grid, .plans-grid { grid-template-columns: 1fr; }
    .cta-box { grid-template-columns: 1fr; }
    .cta-image-side { min-height: 300px; }
    .cta-img-overlay { background: linear-gradient(to bottom, transparent 50%, var(--dark-3) 100%); }
    .section-heading { margin-bottom: 32px; }
    h1 { font-size: clamp(4rem, 18vw, 7rem); }
  }
</style>

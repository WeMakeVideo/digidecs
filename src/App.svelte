<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  gsap.registerPlugin(ScrollTrigger);

  const stats = [
    { value: '∞', label: 'Monthly headaches removed' },
    { value: '-100%*', label: 'Stale screen syndrome' },
    { value: '+', label: 'Brand consistency' },
    { value: 'MAX', label: 'Visual impact' }
  ];

  const features = [
    {
      title: 'Managed display updates',
      copy: 'We keep your venue screens current on a monthly subscription, so your content never feels tired, forgotten, or patched together at the last minute.'
    },
    {
      title: 'Custom branded content',
      copy: 'Promos, menus, motion graphics, events, welcome screens, and venue visuals tailored to your brand and atmosphere.'
    },
    {
      title: 'Video content & interactive holes',
      copy: 'Turn ordinary display moments into theatrical little showpieces that add energy, anticipation, and a more premium guest experience.'
    },
    {
      title: 'Subscription simplicity',
      copy: 'Predictable creative support without irregular design costs, rushed one-off jobs, or old slides looping into oblivion.'
    }
  ];

  const plans = [
    {
      name: 'Refresh',
      price: 'Monthly subscription',
      desc: 'For venues that need polished, regular day-to-day screen updates.',
      bullets: ['Branded screen graphics', 'Regular content swaps', 'Promotions & events', 'Fast-turnaround updates']
    },
    {
      name: 'Showtime',
      price: 'Subscription + motion',
      desc: 'For venues that want animated content and a more cinematic digital presence.',
      bullets: ['Everything in Refresh', 'Animated promos', 'Motion-led campaigns', 'Launch & event content']
    },
    {
      name: 'Interactive',
      price: 'Custom retainer',
      desc: 'For venues that want reactive moments, display spectacle, and attraction-style digital content.',
      bullets: ['Interactive display concepts', 'Attraction-style moments', 'Playable / reactive visuals', 'Ongoing creative direction']
    }
  ];

  const floatingCards = [
    { title: 'Halloween takeover', x: '7%', y: '14%', r: -8 },
    { title: '2-for-1 Tuesday', x: '73%', y: '18%', r: 7 },
    { title: 'Interactive hole intro', x: '10%', y: '72%', r: -5 },
    { title: 'Kids party welcome screen', x: '67%', y: '74%', r: 8 }
  ];

  let hero;
  let glow;
  let mockup;
  let featureCards = [];
  let planCards = [];
  let cta;
  let gridBars = [];

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    gsap.to(glow, {
      x: event.clientX - rect.left - rect.width / 2,
      y: event.clientY - rect.top - rect.height / 2,
      duration: 0.45,
      ease: 'power3.out'
    });
    const rotateY = gsap.utils.mapRange(0, rect.width, -9, 9, event.clientX - rect.left);
    const rotateX = gsap.utils.mapRange(0, rect.height, 8, -8, event.clientY - rect.top);
    gsap.to(mockup, {
      rotateX, rotateY, y: -8, duration: 0.45, ease: 'power3.out',
      transformPerspective: 1200, transformOrigin: 'center center'
    });
  }

  function resetPointer() {
    gsap.to(mockup, { rotateX: 0, rotateY: 0, y: 0, duration: 0.6, ease: 'power3.out' });
  }

  onMount(() => {
    const ctx = gsap.context(() => {
      gsap.set(['.hero-copy > *', '.hero-nav'], { y: 24, opacity: 0 });
      gsap.set(mockup, { opacity: 0, scale: 0.92, y: 30, rotateX: 8 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.hero-nav', { opacity: 1, y: 0, duration: 0.7 })
        .to('.hero-copy > *', { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, '-=0.35')
        .to(mockup, { opacity: 1, scale: 1, y: 0, rotateX: 0, duration: 1.1 }, '-=0.8');

      gsap.to('.orb-a', { scale: 1.15, opacity: 0.65, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.orb-b', { scale: 1.08, opacity: 0.35, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to('.float-card', { y: '-=10', duration: 3.2, stagger: 0.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });

      gridBars.forEach((bar, index) => {
        gsap.to(bar, { height: 40 + ((index * 17) % 70), duration: 1.1 + index * 0.08, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      });

      featureCards.forEach((card, index) => {
        gsap.fromTo(card, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, delay: index * 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%' }
        });
      });

      planCards.forEach((card, index) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0, rotateZ: index === 1 ? 0 : index === 0 ? -1.5 : 1.5 },
          { y: 0, opacity: 1, rotateZ: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%' } }
        );
      });

      gsap.fromTo(cta, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: cta, start: 'top 85%' }
      });
    }, hero);

    return () => ctx.revert();
  });
</script>

<svelte:head>
  <title>DigiDecs | Subscription Content for Digital Displays</title>
  <meta name="description" content="DigiDecs keeps venue displays fresh with custom branded content, motion graphics, promos, and interactive digital experiences on a subscription basis." />
</svelte:head>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<div class="page" bind:this={hero} on:mousemove={handlePointerMove} on:mouseleave={resetPointer}>
  <div class="bg-grid"></div>
  <div class="orb orb-a"></div>
  <div class="orb orb-b"></div>
  <div class="pointer-glow" bind:this={glow}></div>

  <section class="hero-shell">
    <header class="hero-nav glass">
      <div class="brand-wrap">
        <div class="brand">digi<span>decs</span></div>
        <div class="pill desktop-pill">Subscription content for digital displays</div>
      </div>
      <a href="#contact" class="btn btn-ghost">Book a demo</a>
    </header>

    <div class="hero-grid">
      <div class="hero-copy">
        <div class="eyebrow glass pink">Easy, custom &amp; branded content</div>
        <h1>Keep your <span>digital displays alive.</span></h1>
        <p class="lede">
          DigiDecs is a subscription service that keeps your venue screens updated with polished,
          branded visuals, motion content, promos, event graphics, and interactive display moments.
          No more looping relics. No more last-minute scramble confetti.
        </p>
        <div class="actions">
          <a href="#contact" class="btn btn-light">Start a subscription</a>
          <a href="#examples" class="btn btn-ghost">See example content</a>
        </div>
        <div class="stats">
          {#each stats as stat}
            <div class="stat glass">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          {/each}
        </div>
      </div>

      <div class="mockup-wrap">
        <div class="mockup glass" bind:this={mockup}>
          <div class="mockup-screen">
            <div class="screen-top">
              <div>
                <div class="mini-label">Live content deck</div>
                <h3>Venue screen preview</h3>
              </div>
              <div class="badge">Updated this week</div>
            </div>
            <div class="screen-main">
              <div class="campaign-card">
                <div class="mini-label">Campaign</div>
                <h4>Spring promo launch</h4>
                <p>Animated offer slides, branded leaderboard visuals, and social-ready promo motion.</p>
                <div class="tag-row">
                  <span>Motion</span><span>Branded</span><span>Scheduled</span>
                </div>
              </div>
              <div class="side-stack">
                <div class="mini-panel glass-soft">
                  <div class="panel-title">Upcoming content</div>
                  <div class="panel-list">
                    <div>Birthday package upsell</div>
                    <div>Easter event promos</div>
                    <div>School holiday welcome screens</div>
                  </div>
                </div>
                <div class="mini-panel glass-soft">
                  <div class="panel-title">Interactive moments</div>
                  <div class="bars">
                    {#each [1,2,3,4,5] as _, i}
                      <div class="bar" bind:this={gridBars[i]}></div>
                    {/each}
                  </div>
                </div>
              </div>
            </div>
            {#each floatingCards as card}
              <div class="float-card glass-soft" style={`left:${card.x}; top:${card.y}; transform: rotate(${card.r}deg);`}>
                {card.title}
              </div>
            {/each}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section features" id="examples">
    <div class="feature-grid">
      {#each features as feature, i}
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <article
          class="feature-card glass"
          bind:this={featureCards[i]}
          on:mouseenter={(e) => gsap.to(e.currentTarget, { y: -8, scale: 1.02, boxShadow: '0 24px 80px rgba(205,70,255,0.18)', duration: 0.35, ease: 'power3.out' })}
          on:mouseleave={(e) => gsap.to(e.currentTarget, { y: 0, scale: 1, boxShadow: '0 0 0 rgba(0,0,0,0)', duration: 0.35, ease: 'power3.out' })}
        >
          <div class="icon-dot"></div>
          <h3>{feature.title}</h3>
          <p>{feature.copy}</p>
        </article>
      {/each}
    </div>
  </section>

  <section class="section story">
    <div class="story-copy">
      <div class="eyebrow glass orange">Built for venues that want spectacle</div>
      <h2>More than a screen. <span>A living part of the experience.</span></h2>
      <p>
        DigiDecs can support attraction promos, welcome screens, event campaigns, branded loops,
        upsells, motion-led storytelling, and interactive hole content that makes the venue feel
        designed rather than merely decorated.
      </p>
      <div class="check-list">
        <div class="check glass-soft">Seasonal campaigns without rebuilding everything from scratch</div>
        <div class="check glass-soft">Fast content swaps for events, offers, and launches</div>
        <div class="check glass-soft">Higher-end brand presentation across all venue displays</div>
      </div>
    </div>
    <div class="plan-grid">
      {#each plans as plan, i}
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <article
          class:featured={i === 1}
          class="plan-card glass"
          bind:this={planCards[i]}
          on:mouseenter={(e) => gsap.to(e.currentTarget, { y: -12, rotateZ: i===1?0:i===0?-1:1, duration: 0.35, ease: 'power3.out' })}
          on:mouseleave={(e) => gsap.to(e.currentTarget, { y: 0, rotateZ: 0, duration: 0.35, ease: 'power3.out' })}
        >
          <div class="plan-name">{plan.name}</div>
          <div class="plan-price">{plan.price}</div>
          <p>{plan.desc}</p>
          <ul>
            {#each plan.bullets as bullet}
              <li>{bullet}</li>
            {/each}
          </ul>
        </article>
      {/each}
    </div>
  </section>

  <section class="section">
    <div class="cta glass" bind:this={cta} id="contact">
      <div class="cta-copy">
        <div class="pill">As seen in Parkdean Resorts</div>
        <h2>Your screens deserve better than a stale loop.</h2>
        <p>Bring DigiDecs in as your on-call creative engine for digital displays, motion content, and venue-wide visual polish.</p>
      </div>
      <div class="cta-actions">
        <a href="mailto:hello@digidecs.co.uk" class="btn btn-light">Get pricing</a>
        <a href="mailto:hello@digidecs.co.uk" class="btn btn-ghost">Talk about your venue</a>
      </div>
    </div>
  </section>
</div>

<style>
  :global(html){scroll-behavior:smooth}
  :global(body){margin:0;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#070916;color:white}
  :global(*){box-sizing:border-box}

  .page{position:relative;overflow:hidden;min-height:100vh;background:radial-gradient(circle at top left,rgba(248,75,255,0.12),transparent 22%),radial-gradient(circle at bottom right,rgba(0,216,255,0.1),transparent 24%),linear-gradient(180deg,#070916 0%,#090d1b 100%)}
  .bg-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,0.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.045) 1px,transparent 1px);background-size:72px 72px;mask-image:radial-gradient(circle at center,black 40%,transparent 85%);pointer-events:none}
  .orb{position:absolute;border-radius:999px;filter:blur(80px);pointer-events:none}
  .orb-a{width:28rem;height:28rem;left:-8rem;top:-6rem;background:rgba(188,44,255,0.28)}
  .orb-b{width:30rem;height:30rem;right:-8rem;top:8rem;background:rgba(0,212,255,0.18)}
  .pointer-glow{position:absolute;left:50%;top:35%;width:36rem;height:36rem;border-radius:999px;background:radial-gradient(circle,rgba(255,255,255,0.12),rgba(255,255,255,0.04) 28%,transparent 62%);filter:blur(10px);pointer-events:none;transform:translate(-50%,-50%)}
  .hero-shell,.section{position:relative;z-index:2;width:min(1280px,calc(100% - 32px));margin:0 auto}
  .hero-shell{padding:24px 0 72px}
  .section{padding:18px 0 88px}
  .glass{background:linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.045));border:1px solid rgba(255,255,255,0.11);box-shadow:0 20px 80px rgba(0,0,0,0.18);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
  .glass-soft{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.09);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
  .hero-nav{padding:16px 18px;border-radius:24px;display:flex;align-items:center;justify-content:space-between;gap:16px}
  .brand-wrap{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
  .brand{padding:10px 14px;border-radius:18px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.08);font-size:1.45rem;font-weight:900;letter-spacing:-0.04em;line-height:1}
  .brand span{color:#ff9d3c}
  .pill,.eyebrow{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:10px 14px;font-size:0.92rem;color:rgba(255,255,255,0.86);width:fit-content}
  .desktop-pill{color:rgba(255,255,255,0.68);background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08)}
  .pink{color:#ffd7ff;background:rgba(215,74,255,0.14);border:1px solid rgba(215,74,255,0.22)}
  .orange{color:#ffe2bc;background:rgba(255,155,59,0.14);border:1px solid rgba(255,155,59,0.22)}
  .hero-grid{margin-top:32px;display:grid;grid-template-columns:1.02fr 0.98fr;gap:36px;align-items:center}
  .hero-copy h1,.story-copy h2,.cta h2{margin:0;letter-spacing:-0.055em;line-height:0.94;font-weight:950}
  .hero-copy h1{margin-top:18px;font-size:clamp(3.6rem,8vw,6.9rem);max-width:10ch}
  .hero-copy h1 span,.story-copy h2 span{display:block;background:linear-gradient(90deg,#ffffff 0%,#f7cdfb 50%,#ffcf91 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
  .lede,.story-copy p,.cta p,.plan-card p,.feature-card p{color:rgba(255,255,255,0.72);line-height:1.75}
  .lede{max-width:40rem;margin:22px 0 0;font-size:1.12rem}
  .actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:28px}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:15px 22px;border-radius:999px;text-decoration:none;font-weight:700;transition:transform 0.25s ease,background 0.25s ease,border-color 0.25s ease}
  .btn:hover{transform:translateY(-2px)}
  .btn-light{color:#060812;background:white}
  .btn-ghost{color:white;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12)}
  .stats{margin-top:34px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;max-width:760px}
  .stat{border-radius:28px;padding:20px}
  .stat strong{display:block;font-size:2rem;font-weight:900;letter-spacing:-0.04em}
  .stat span{display:block;margin-top:8px;color:rgba(255,255,255,0.62);line-height:1.4;font-size:0.94rem}
  .mockup-wrap{position:relative;perspective:1400px}
  .mockup{border-radius:34px;padding:14px;transform-style:preserve-3d}
  .mockup-screen{position:relative;min-height:720px;overflow:hidden;border-radius:28px;border:1px solid rgba(255,255,255,0.09);background:radial-gradient(circle at top left,rgba(255,88,245,0.22),transparent 22%),radial-gradient(circle at bottom right,rgba(0,212,255,0.16),transparent 18%),linear-gradient(180deg,#0b1020 0%,#11182d 100%);padding:24px}
  .screen-top{display:flex;align-items:flex-start;justify-content:space-between;gap:20px}
  .mini-label,.plan-name,.panel-title{text-transform:uppercase;letter-spacing:0.25em;font-size:0.72rem;color:rgba(255,255,255,0.48)}
  .screen-top h3,.campaign-card h4,.cta h2,.story-copy h2{margin:8px 0 0}
  .screen-top h3{font-size:1.8rem;letter-spacing:-0.04em}
  .badge{border-radius:999px;padding:10px 14px;background:rgba(74,222,128,0.12);color:#d8ffe8;border:1px solid rgba(74,222,128,0.18);font-size:0.84rem;white-space:nowrap}
  .screen-main{display:grid;grid-template-columns:1.18fr 0.82fr;gap:18px;margin-top:20px}
  .campaign-card{border-radius:28px;padding:24px;min-height:320px;background:linear-gradient(135deg,rgba(236,72,153,0.3),rgba(124,58,237,0.16),rgba(255,157,60,0.24));border:1px solid rgba(255,255,255,0.1);position:relative;overflow:hidden}
  .campaign-card::after{content:'';position:absolute;right:-30px;top:-30px;width:120px;height:120px;border-radius:999px;background:rgba(255,255,255,0.12);filter:blur(18px)}
  .campaign-card h4{font-size:2.3rem;line-height:0.95;letter-spacing:-0.05em;margin-bottom:12px}
  .campaign-card p{max-width:26ch;color:rgba(255,255,255,0.76)}
  .tag-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
  .tag-row span{border-radius:999px;padding:9px 12px;font-size:0.78rem;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.85)}
  .side-stack{display:grid;gap:16px}
  .mini-panel{border-radius:26px;padding:18px}
  .panel-list{display:grid;gap:10px;margin-top:14px}
  .panel-list div{background:rgba(255,255,255,0.05);border-radius:18px;padding:12px 14px;color:rgba(255,255,255,0.84)}
  .bars{display:flex;align-items:flex-end;gap:8px;height:96px;margin-top:18px}
  .bar{flex:1;height:26px;border-radius:18px 18px 6px 6px;background:linear-gradient(180deg,#7ae7ff 0%,#f348e5 52%,#ffb04b 100%)}
  .float-card{position:absolute;z-index:3;padding:10px 14px;border-radius:16px;font-size:0.78rem;color:rgba(255,255,255,0.86)}
  .feature-grid,.plan-grid{display:grid;gap:16px}
  .feature-grid{grid-template-columns:repeat(4,1fr)}
  .feature-card,.plan-card,.cta{border-radius:32px}
  .feature-card{padding:26px}
  .feature-card h3{margin:18px 0 10px;font-size:1.35rem;letter-spacing:-0.03em}
  .icon-dot{width:52px;height:52px;border-radius:18px;background:linear-gradient(135deg,#ff4fd8 0%,#ffb44c 100%);box-shadow:0 20px 50px rgba(255,103,209,0.26)}
  .story{display:grid;grid-template-columns:0.9fr 1.1fr;gap:24px;align-items:center}
  .story-copy h2{margin-top:18px;font-size:clamp(3rem,6vw,5.5rem);max-width:9ch}
  .story-copy p{max-width:42rem;margin-top:18px;font-size:1.06rem}
  .check-list{display:grid;gap:12px;margin-top:26px}
  .check{padding:16px 18px;border-radius:22px;color:rgba(255,255,255,0.88)}
  .plan-grid{grid-template-columns:repeat(3,1fr)}
  .plan-card{padding:26px}
  .plan-card.featured{background:linear-gradient(180deg,rgba(214,68,255,0.18),rgba(255,255,255,0.05))}
  .plan-price{margin-top:10px;font-size:1.9rem;font-weight:900;letter-spacing:-0.04em}
  .plan-card ul{list-style:none;padding:0;margin:20px 0 0;display:grid;gap:10px}
  .plan-card li{position:relative;padding-left:18px;color:rgba(255,255,255,0.86)}
  .plan-card li::before{content:'•';position:absolute;left:0;color:#f08cff}
  .cta{padding:34px;display:grid;grid-template-columns:1fr auto;gap:24px;align-items:center;background:radial-gradient(circle at top right,rgba(255,166,64,0.14),transparent 26%),radial-gradient(circle at bottom left,rgba(207,77,255,0.18),transparent 30%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))}
  .cta h2{margin-top:18px;font-size:clamp(2.8rem,5.2vw,5rem);max-width:12ch}
  .cta-actions{display:flex;flex-direction:column;gap:12px}

  @media(max-width:1100px){
    .hero-grid,.story{grid-template-columns:1fr}
    .feature-grid,.plan-grid,.stats{grid-template-columns:repeat(2,1fr)}
    .cta{grid-template-columns:1fr}
    .cta h2,.story-copy h2{max-width:none}
  }
  @media(max-width:760px){
    .hero-shell{padding-top:14px;padding-bottom:56px}
    .hero-nav{padding:14px}
    .desktop-pill,.float-card{display:none}
    .feature-grid,.plan-grid,.stats,.screen-main{grid-template-columns:1fr}
    .mockup-screen{min-height:auto}
    .screen-top{flex-direction:column;align-items:flex-start}
    .campaign-card h4{font-size:1.8rem}
    .hero-copy h1{font-size:clamp(2.8rem,14vw,4.4rem)}
    .section{padding-bottom:60px}
    .cta,.feature-card,.plan-card,.stat,.mockup,.hero-nav{border-radius:24px}
  }
</style>

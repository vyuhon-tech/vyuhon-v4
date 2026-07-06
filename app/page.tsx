'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import HeroBackground from '@/components/ui/HeroBackground';
import CTABanner from '@/components/ui/CTABanner';
import { PILLARS, JOURNEY_STEPS } from '@/data/services';

const WHY = [
  { color: 'var(--purple)', bg: 'rgba(139,92,246,0.1)', title: 'One partner, end to end', body: 'Strategy, design, engineering and AI — one team across every stage of your journey, carrying full context throughout.' },
  { color: 'var(--teal)', bg: 'rgba(16,185,129,0.1)', title: 'AI-first by design', body: 'AI is woven into every engagement from the start — not bolted on as an afterthought when the project is already built.' },
  { color: 'var(--blue)', bg: 'rgba(59,130,246,0.1)', title: 'Outcomes over outputs', body: 'We measure success by business value — revenue generated, costs reduced, decisions improved — not by features delivered.' },
];

export default function Home() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const hw1Ref = useRef<HTMLSpanElement>(null);
  const hw2Ref = useRef<HTMLSpanElement>(null);
  const hw3Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({ delay: 0.15 });
      if (badgeRef.current) tl.to(badgeRef.current, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' });
      const hws = [hw1Ref.current, hw2Ref.current, hw3Ref.current].filter(Boolean);
      if (hws.length) tl.to(hws, { opacity: 1, y: '0%', stagger: .08, duration: .9, ease: 'power4.out' }, '-=.4');
      if (subRef.current) tl.to(subRef.current, { opacity: 1, y: 0, duration: .75, ease: 'power3.out' }, '-=.4');
      if (ctasRef.current) tl.to(ctasRef.current, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, '-=.42');

      // scroll reveals
      document.querySelectorAll<HTMLElement>('.reveal').forEach(el => {
        ScrollTrigger.create({ trigger: el, start: 'top 89%', onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: .72, ease: 'power3.out' }) });
      });
    };
    run();
  }, []);

  return (
    <>
      {/* HERO */}
      <header className="hero-dark">
        {/* Particle network layer */}
        <HeroBackground />

        {/* Animated gradient orbs */}
        <div style={{
          position: 'absolute', pointerEvents: 'none',
          width: 900, height: 700, top: '-16%', right: '-14%',
          background: 'radial-gradient(ellipse,rgba(88,46,200,0.42) 0%,rgba(60,20,150,0.18) 32%,transparent 62%)',
          filter: 'blur(3px)',
          animation: 'floatOrb1 18s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', pointerEvents: 'none',
          width: 600, height: 500, bottom: '-4%', left: '-6%',
          background: 'radial-gradient(ellipse,rgba(16,185,129,0.16) 0%,transparent 65%)',
          filter: 'blur(60px)',
          animation: 'floatOrb2 22s ease-in-out infinite 4s',
        }} />
        <div style={{
          position: 'absolute', pointerEvents: 'none',
          width: 500, height: 400, top: '40%', left: '30%',
          background: 'radial-gradient(ellipse,rgba(59,130,246,0.1) 0%,transparent 65%)',
          filter: 'blur(80px)',
          animation: 'floatOrb3 26s ease-in-out infinite 2s',
        }} />

        <div className="hero-body">
          <div className="hero-center">
            <div ref={badgeRef} className="hero-eyebrow">
              <span className="hbar"></span>
              <span>AI-First Business Transformation Partner</span>
            </div>
            <h1 className="hero-h1">
              <span className="hw-wrap"><span ref={hw1Ref} className="hw">We don&apos;t build</span></span>
              <span className="hw-wrap"><span ref={hw2Ref} className="hw">software. We</span></span>
              <span className="hw-wrap"><span ref={hw3Ref} className="hw hw-italic">transform.</span></span>
            </h1>
          </div>
        </div>

        <div className="hero-foot">
          <p ref={subRef} className="hero-sub">
            Vyuhon partners with organisations to imagine, design, build, implement, and continuously optimise <strong>intelligent businesses</strong> — from first conversation to full-scale operation.
          </p>
          <div ref={ctasRef} className="hero-ctas">
            <Link href="/contact" className="btn btn-primary btn-lg">Start a Conversation →</Link>
            <Link href="/services" className="btn btn-outline-white btn-lg">Explore Services</Link>
          </div>
        </div>
      </header>

      {/* MARQUEE */}
      <div className="marquee-bar">
        <div className="marquee-track">
          {['Strategy & Advisory','Product & Innovation','Experience Design','AI & Data','Engineering','Enterprise Implementation','Managed Services',
            'Strategy & Advisory','Product & Innovation','Experience Design','AI & Data','Engineering','Enterprise Implementation','Managed Services'].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

      {/* PILLARS */}
      <section className="sec-white">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="eyebrow reveal">What We Do</div>
              <h2 className="display-md reveal" style={{ marginTop: 12, color: 'var(--ink)' }}>Seven disciplines.<br />One accountable team.</h2>
            </div>
            <p className="body-md sec-head-right reveal">Built to connect — bring us in for one pillar or the full transformation journey.</p>
          </div>
          <div className="pillars">
            {PILLARS.map(p => (
              <div key={p.num} className="pillar reveal">
                <div className="pillar-num">{p.num}</div>
                <div className="pillar-title">{p.title}</div>
                <div className="pillar-sub">{p.sub}</div>
              </div>
            ))}
            <div className="pillar pillar-cta reveal">
              <h3>Built to work as one system →</h3>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="sec-dark">
        <div style={{ position:'absolute', pointerEvents:'none', width:700, height:500, top:'-10%', left:'50%', transform:'translateX(-50%)', background:'radial-gradient(ellipse,rgba(139,92,246,0.22),transparent 65%)', filter:'blur(2px)' }}></div>
        <div className="grid-bg" style={{ position:'absolute', inset:0 }}></div>
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div className="sec-head">
            <div>
              <div className="eyebrow-dark reveal" style={{ marginBottom: 12 }}>The Vyuhon Journey</div>
              <h2 className="display-md reveal" style={{ color: '#fff' }}>One path. Nine moves.<br /><span className="tg-hero">One team throughout.</span></h2>
            </div>
            <p className="sec-head-right reveal" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.88rem', lineHeight: 1.75 }}>The same team carries every stage — no re-briefing, no context lost.</p>
          </div>
          <div className="journey">
            {JOURNEY_STEPS.map((step, i) => (
              <div key={step} className="jstep reveal">
                <span className="jnum">0{i + 1}</span>
                <span className="jname">{step}</span>
                <div className="jbar"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="sec-white">
        <div className="container">
          <div className="sec-head">
            <div>
              <div className="eyebrow reveal">Why Vyuhon</div>
              <h2 className="display-md reveal" style={{ marginTop: 12, color: 'var(--ink)' }}>A different kind of<br />transformation partner.</h2>
            </div>
            <div className="sec-head-right reveal" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p className="body-md" style={{ fontStyle: 'italic' }}>&ldquo;We don&apos;t build software. We transform businesses.&rdquo;</p>
              <Link href="/about" className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start' }}>About Vyuhon →</Link>
            </div>
          </div>
          <div className="why-grid">
            {WHY.map(w => (
              <div key={w.title} className="why-card reveal">
                <div className="why-dot" style={{ background: w.bg }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: w.color }}></div>
                </div>
                <h3 className="display-sm" style={{ color: 'var(--ink)', marginBottom: 10 }}>{w.title}</h3>
                <p className="body-sm">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to transform your business?"
        subtitle="Let's start with one honest conversation about where you are and where you want to go."
        primaryLabel="Talk to Vyuhon →"
        primaryHref="/contact"
      />
    </>
  );
}

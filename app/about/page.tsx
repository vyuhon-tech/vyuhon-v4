import type { Metadata } from 'next';
import Link from 'next/link';
import CTABanner from '@/components/ui/CTABanner';

export const metadata: Metadata = {
  title: 'About Vyuhon | AI-First Business Transformation Partner',
  description: 'Vyuhon was founded on the belief that strategy without execution creates no impact, and software without adoption creates no value.',
};

const STATS = [
  { v:'7', l:'Service disciplines' },
  { v:'9', l:'Stage transformation journey' },
  { v:'1', l:'Accountable team throughout' },
  { v:'100%', l:'AI-first across every engagement' },
];

const VALUES = [
  { icon:'🎯', color:'var(--purple)', bg:'rgba(139,92,246,0.08)', title:'Outcomes over outputs', body:'We measure success by business impact — revenue, costs reduced, decisions improved.' },
  { icon:'🤝', color:'var(--teal)', bg:'rgba(16,185,129,0.08)', title:'One team, full journey', body:'The same people carry the work from first conversation to long-term optimisation.' },
  { icon:'ℹ️', color:'var(--blue)', bg:'rgba(59,130,246,0.08)', title:'Intellectual honesty', body:'We tell you when AI isn\'t right, when data isn\'t ready, or when a simpler solution wins.' },
  { icon:'🔒', color:'var(--amber)', bg:'rgba(245,158,11,0.08)', title:'AI-first by design', body:'Every engagement is designed around what AI makes newly possible — not retrofitted after.' },
  { icon:'✏️', color:'var(--purple)', bg:'rgba(139,92,246,0.08)', title:'Human-centered engineering', body:'Design thinking and engineering precision working as one discipline.' },
  { icon:'🛡️', color:'var(--teal)', bg:'rgba(16,185,129,0.08)', title:'Long-term partnership', body:'We stay after launch through managed services — adoption is the goal, not the delivery.' },
];

export default function AboutPage() {
  return (
    <>
      <section className="hero-short" style={{ background:'linear-gradient(165deg,#0D0C18,#0A0A0F 55%,#0B1018)' }}>
        <div style={{ position:'absolute', pointerEvents:'none', borderRadius:'50%', width:600, height:500, top:'-10%', left:'-5%', background:'rgba(139,92,246,0.13)', filter:'blur(160px)' }}></div>
        <div className="grid-bg" style={{ position:'absolute', inset:0 }}></div>
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div className="eyebrow-dark" style={{ marginBottom:20 }}>About Vyuhon</div>
          <h1 className="display-lg" style={{ color:'#fff', marginBottom:28 }}>We partner with organisations<br /><span className="tg-hero">to transform with confidence.</span></h1>
          <blockquote style={{ paddingLeft:20, borderLeft:'2px solid rgba(139,92,246,0.45)', fontFamily:"'Plus Jakarta Sans',sans-serif", fontStyle:'italic', fontSize:'1.05rem', lineHeight:1.78, color:'rgba(255,255,255,0.48)', maxWidth:580 }}>
            &ldquo;We don&apos;t build software. We transform businesses. Strategy without execution creates no impact, and software without adoption creates no value.&rdquo;
          </blockquote>
        </div>
      </section>

      <section className="sec-white">
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1.1fr 0.9fr', gap:56, alignItems:'start' }} className="about-grid">
            <div>
              <div className="eyebrow reveal" style={{ display:'inline-flex', marginBottom:16 }}>What We Are</div>
              <h2 className="display-md reveal" style={{ color:'var(--ink)', marginBottom:20 }}>AI-First Business<br />Transformation Partner</h2>
              <p className="body-lg reveal" style={{ marginBottom:16 }}>Vyuhon helps organisations solve complex business challenges through consulting, product strategy, design, engineering, AI, enterprise implementation, and managed services — all under one roof, delivered by one team.</p>
              <p className="body-md reveal" style={{ marginBottom:16 }}>We are not a software development company or a traditional IT services provider. We partner with organisations to imagine, design, build, implement, operate, and continuously optimise intelligent businesses.</p>
              <p className="body-md reveal" style={{ marginBottom:28 }}>Our promise: <strong style={{ color:'var(--ink)', fontWeight:700 }}>From Strategy to Scale. One Trusted Partner.</strong></p>
              <div className="reveal"><Link href="/services" className="btn btn-primary btn-sm">Our Services →</Link></div>
            </div>
            <div className="reveal">
              <div className="stats">
                {STATS.map(s => (
                  <div key={s.v} className="stat"><div className="stat-v">{s.v}</div><div className="stat-l">{s.l}</div></div>
                ))}
                <div className="stat-loc">
                  <span style={{ fontSize:'1.4rem' }}>🇮🇳</span>
                  <div>
                    <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:14, fontWeight:700, color:'var(--ink)' }}>Bengaluru, India</div>
                    <div className="body-sm" style={{ marginTop:2 }}>Headquartered · Remote-first globally</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-surface">
        <div className="container">
          <div style={{ textAlign:'center', maxWidth:440, margin:'0 auto 48px' }}>
            <div className="eyebrow reveal" style={{ display:'inline-flex', marginBottom:14 }}>Our Principles</div>
            <h2 className="display-md reveal" style={{ color:'var(--ink)' }}>What we stand for</h2>
          </div>
          <div className="vals">
            {VALUES.map(v => (
              <div key={v.title} className="val-card reveal">
                <div className="val-icon" style={{ background: v.bg }}>{v.icon}</div>
                <h4 style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:'13.5px', fontWeight:700, color:'var(--ink)', marginBottom:8 }}>{v.title}</h4>
                <p className="body-sm">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Let's start a conversation"
        subtitle="Tell us about your business, your challenges, and where you want to be."
        primaryLabel="Get in Touch →"
        primaryHref="/contact"
        secondaryLabel="Our Services"
        secondaryHref="/services"
      />
    </>
  );
}

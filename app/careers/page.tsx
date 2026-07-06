import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Careers at Vyuhon | Build the AI-Native Enterprise',
  description: 'We\'re looking for consultants, engineers, designers, and AI practitioners who believe in transformation through technology.',
};

const PERKS = [
  { emoji:'🌍', label:'Remote-first', sub:'Work from anywhere globally' },
  { emoji:'⚡', label:'Equity for all', sub:'Every team member is an owner' },
  { emoji:'📚', label:'Learning budget', sub:'Annual learning & conference budget' },
  { emoji:'🛠️', label:'Build from day 1', sub:'Ship real things immediately' },
  { emoji:'🤝', label:'Direct access', sub:'Work with founders daily' },
  { emoji:'🎯', label:'Real impact', sub:'Your work drives transformation' },
];

export default function CareersPage() {
  return (
    <>
      <section className="hero-short" style={{ background:'linear-gradient(165deg,#07060F,#09091A 50%,#070B14)' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 60% 70% at 25% 50%,rgba(16,185,129,0.1),transparent 65%)', pointerEvents:'none' }}></div>
        <div style={{ position:'absolute', pointerEvents:'none', width:700, height:500, top:'-10%', right:'-10%', background:'radial-gradient(ellipse,rgba(88,46,200,0.24),transparent 65%)', filter:'blur(2px)' }}></div>
        <div className="grid-bg" style={{ position:'absolute', inset:0 }}></div>
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:52, alignItems:'center' }} className="careers-grid">
            <div>
              <div className="eyebrow-dark eyebrow-teal" style={{ marginBottom:20 }}>Careers</div>
              <h1 className="display-lg" style={{ color:'#fff', marginBottom:20 }}>Help organisations transform with AI.</h1>
              <p className="body-lg" style={{ color:'rgba(255,255,255,0.42)' }}>We&apos;re building a team of consultants, engineers, designers, and AI practitioners who believe in transformation — and want to do the work that makes it real.</p>
            </div>
            <div className="perks">
              {PERKS.map(p => (
                <div key={p.label} className="perk">
                  <div style={{ fontSize:'1.4rem' }}>{p.emoji}</div>
                  <strong style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:'13.5px', fontWeight:700, color:'rgba(255,255,255,0.82)' }}>{p.label}</strong>
                  <span className="body-sm" style={{ color:'rgba(255,255,255,0.35)' }}>{p.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec-white">
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:32 }}>
            <div className="eyebrow reveal" style={{ display:'inline-flex', marginBottom:14 }}>Opportunities</div>
            <h2 className="display-md reveal" style={{ color:'var(--ink)' }}>Join the team</h2>
          </div>
          <div className="no-pos reveal">
            <div className="float-2" style={{ width:54, height:54, borderRadius:16, background:'linear-gradient(135deg,rgba(139,92,246,0.08),rgba(16,185,129,0.08))', border:'1px solid rgba(139,92,246,0.15)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:24, margin:'0 auto 24px' }}>✨</div>
            <h3 className="display-sm" style={{ color:'var(--ink)', marginBottom:14 }}>No open positions right now.</h3>
            <p className="body-md" style={{ maxWidth:460, margin:'0 auto 20px' }}>We&apos;re growing carefully and deliberately. While we don&apos;t have open roles today, we&apos;re always excited to meet talented people who want to be part of what we&apos;re building.</p>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'8px 16px', borderRadius:100, background:'var(--surface)', border:'1px solid var(--border)', fontSize:12, color:'var(--ink-soft)', marginBottom:24 }}>
              <span className="ping-dot" style={{ display:'inline-block', width:7, height:7, borderRadius:'50%', background:'var(--teal)' }}></span>
              Check back soon for future opportunities.
            </div>
            <div className="deco-line" style={{ margin:'0 auto 24px', maxWidth:280 }}></div>
            <p className="body-sm" style={{ marginBottom:14 }}>Want to share your background for future consideration?</p>
            <Link href="/contact" className="btn btn-primary btn-sm">Let&apos;s Connect →</Link>
          </div>
        </div>
      </section>

      <section className="sec-white" style={{ paddingTop:0, paddingBottom:80 }}>
        <div className="container">
          <div className="cta-box reveal">
            <div className="cta-inner">
              <h2 className="display-md" style={{ color:'#fff' }}>Shape the future of business transformation</h2>
              <p className="body-md" style={{ color:'rgba(255,255,255,0.45)', marginTop:10 }}>We&apos;d love to hear from exceptional designers, engineers, consultants and AI practitioners.</p>
            </div>
            <div className="cta-right"><Link href="/contact" className="btn btn-primary btn-lg">Get in Touch</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}

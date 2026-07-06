import type { Metadata } from 'next';
import Link from 'next/link';
import CTABanner from '@/components/ui/CTABanner';
import { SERVICES } from '@/data/services';

export const metadata: Metadata = {
  title: 'Services | Vyuhon',
  description: 'Seven interconnected disciplines — strategy, product, design, AI, engineering, implementation and managed services — delivered by one accountable team.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero-short" style={{ paddingTop: 108 }}>
        <div className="hg1"></div><div className="hg2"></div><div className="grid-bg"></div>
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div className="eyebrow-dark" style={{ color:'rgba(139,92,246,0.85)', marginBottom:18 }}>Services</div>
          <h1 className="display-lg" style={{ color:'#fff', maxWidth:680, marginBottom:20 }}>Seven disciplines.<br />One transformation partner.</h1>
          <p className="body-lg" style={{ color:'rgba(255,255,255,0.45)', maxWidth:520, marginBottom:36 }}>Strategy to scale — every pillar connects to the others and is delivered by one accountable team.</p>
          <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
            <Link href="/contact" className="btn btn-primary btn-lg">Start a Conversation</Link>
            <Link href="/about" className="btn btn-outline-white btn-lg">About Us</Link>
          </div>
        </div>
      </section>

      <section className="sec-white" style={{ paddingBottom:0 }}>
        <div className="container">
          <div className="sec-head" style={{ marginBottom:40 }}>
            <div>
              <div className="eyebrow reveal" style={{ display:'inline-flex' }}>What We Do</div>
              <h2 className="display-md reveal" style={{ marginTop:12, color:'var(--ink)' }}>Every engagement,<br />one connected team.</h2>
            </div>
            <p className="body-md sec-head-right reveal">Bring us in for one pillar or the full transformation. Each discipline is built to connect with the others.</p>
          </div>

          <div className="svc-rows reveal">
            {SERVICES.map((s) => (
              <div
                key={s.num}
                className="svc-row"
              >
                <div className="svc-row-num" style={{ color:'var(--ink-muted)' }}>{s.num}</div>
                <div className="svc-row-icon" style={{ background:`${s.color}14` }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={s.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.iconPath}/>
                  </svg>
                </div>
                <div className="svc-row-content">
                  <div className="svc-row-name">{s.title}</div>
                  <div className="svc-row-desc">{s.desc}</div>
                </div>
                <div className="svc-row-chips">
                  {s.chips.map(c => <span key={c}>{c}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-white" style={{ paddingTop:32, paddingBottom:0 }}>
        <div className="container">
          <div className="reveal" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:24, flexWrap:'wrap', padding:'24px 28px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--r-xl)' }}>
            <p className="body-sm" style={{ maxWidth:480 }}>Every pillar is delivered by the same team — so context never gets lost and the work never has to be re-explained to a new partner.</p>
            <Link href="/contact" className="btn btn-primary btn-sm">Start the conversation →</Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="From Strategy to Scale. One Trusted Partner."
        subtitle="Tell us where you are and where you want to go."
        primaryLabel="Start the conversation →"
        primaryHref="/contact"
        secondaryLabel="View AI Platform"
        secondaryHref="/ai-platform"
      />
    </>
  );
}

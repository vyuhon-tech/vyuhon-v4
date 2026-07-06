import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Vyuhon | Start Your Transformation',
  description: 'Whether you\'re exploring your first AI initiative or planning a full business transformation — let\'s start with a conversation.',
};

const CONTACT_PATHS = [
  { icon:'💼', color:'var(--purple)', bg:'rgba(139,92,246,0.08)', title:'Start a Project', body:"Tell us what you're building and where you want to go. We'll respond with an honest assessment within 48 hours.", cta:'Send brief →', href:'mailto:hello@vyuhon.com' },
  { icon:'📞', color:'var(--teal)', bg:'rgba(16,185,129,0.08)', title:'Book a Discovery Call', body:'Free 60-minute conversation to explore your opportunities — no obligation, just an honest conversation.', cta:'Schedule call →', href:'https://calendar.app.google/Xfnc45qzXofR5Z4Z9', external:true },
  { icon:'✉️', color:'var(--blue)', bg:'rgba(59,130,246,0.08)', title:'Email Us Directly', body:null, cta:'Open email →', href:'mailto:hello@vyuhon.com' },
];

export default function ContactPage() {
  return (
    <div style={{ paddingTop:'68px', minHeight:'100vh', background:'#fff' }}>
      <section className="hero-short" style={{ background:'linear-gradient(165deg,#09090F,#0A0A14 55%,#07100D)' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 55% 60% at 75% 35%,rgba(16,185,129,0.18),rgba(59,130,246,0.08),transparent 70%)', pointerEvents:'none' }}></div>
        <div style={{ position:'absolute', pointerEvents:'none', borderRadius:'50%', width:480, height:380, bottom:'-6%', left:'-4%', background:'rgba(139,92,246,0.1)', filter:'blur(100px)' }}></div>
        <div className="grid-bg" style={{ position:'absolute', inset:0 }}></div>
        <div className="container" style={{ position:'relative', zIndex:1, display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:32, flexWrap:'wrap', paddingTop:40 }}>
          <div>
            <div className="eyebrow-dark eyebrow-teal" style={{ marginBottom:18 }}>Contact</div>
            <h1 className="display-lg" style={{ color:'#fff' }}>Let&apos;s start your<br />transformation journey.</h1>
          </div>
          <div style={{ fontSize:13, color:'rgba(255,255,255,0.38)', display:'flex', gap:18, flexWrap:'wrap', alignSelf:'flex-end', paddingBottom:4 }}>
            <span>📍 Bengaluru, India</span>
            <span>⏱ Responds within 24h</span>
          </div>
        </div>
      </section>

      <section className="sec-white">
        <div className="container" style={{ maxWidth:600, margin:'0 auto' }}>
          <p className="body-lg reveal" style={{ marginBottom:32, maxWidth:480 }}>
            Whether you&apos;re exploring your first AI initiative or planning a full business transformation — we&apos;re ready to listen, advise, and partner with you for the long term.
          </p>

          {CONTACT_PATHS.map(p => (
            <a key={p.title} className="contact-link reveal" href={p.href} target={p.external ? '_blank' : undefined} rel={p.external ? 'noopener noreferrer' : undefined}>
              <div className="c-icon" style={{ background:p.bg }}>{p.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:14, fontWeight:700, color:'var(--ink)', marginBottom:4 }}>{p.title}</div>
                {p.body ? (
                  <p className="body-sm">{p.body}</p>
                ) : (
                  <p className="body-sm"><span style={{ color:'var(--purple)', fontWeight:700 }}>hello@vyuhon.com</span> — we respond to every message personally, usually within a few hours.</p>
                )}
              </div>
              <span style={{ fontSize:12, fontWeight:700, flexShrink:0, alignSelf:'center', color:p.color }}>{p.cta}</span>
            </a>
          ))}

          <div className="reveal" style={{ display:'flex', alignItems:'center', gap:14, padding:'16px 20px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--r-xl)', marginTop:4 }}>
            <span style={{ fontSize:'1.4rem' }}>🇮🇳</span>
            <div>
              <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:14, fontWeight:700, color:'var(--ink)' }}>Bengaluru, India</div>
              <div className="body-sm" style={{ marginTop:2 }}>Headquartered · Remote-first globally</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

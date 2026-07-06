import type { Metadata } from 'next';
import Link from 'next/link';
import { INSIGHTS } from '@/data/insights';

export const metadata: Metadata = {
  title: 'Insights | Vyuhon',
  description: 'Strategy, AI, product design and engineering perspectives from the Vyuhon team.',
};

const featured = INSIGHTS[0];
const grid = INSIGHTS.slice(1);

const ACCENT_COLORS: Record<string, string> = {
  purple: 'var(--purple)', teal: 'var(--teal)', blue: 'var(--blue)', amber: 'var(--amber)', red: '#DC2626',
};

export default function InsightsPage() {
  return (
    <>
      <section className="hero-short" style={{ background:'linear-gradient(160deg,#09090F,#0A0C18 55%,#08100F)' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 65% 55% at 70% 30%,rgba(59,130,246,0.18),rgba(139,92,246,0.08),transparent 70%)', pointerEvents:'none' }}></div>
        <div className="grid-bg" style={{ position:'absolute', inset:0 }}></div>
        <div className="container" style={{ position:'relative', zIndex:1, paddingTop:40 }}>
          <div className="eyebrow-dark" style={{ color:'rgba(59,130,246,0.85)', marginBottom:18 }}>Insights</div>
          <h1 className="display-lg" style={{ color:'#fff' }}>Thinking on transformation</h1>
          <p className="body-md" style={{ color:'rgba(255,255,255,0.42)', maxWidth:480, marginTop:16 }}>Strategy, AI, product design and engineering perspectives from the Vyuhon team.</p>
        </div>
      </section>

      <section className="sec-white">
        <div className="container">
          {/* Featured */}
          <Link href={`/insights/${featured.slug}`} className="feat-post reveal">
            <div className="fp-accent" style={{ background:`linear-gradient(180deg,${ACCENT_COLORS[featured.catClass] ?? 'var(--purple)'},rgba(139,92,246,0.4))` }}></div>
            <div className="fp-body">
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:18, flexWrap:'wrap' }}>
                <span className={`chip-tag ${featured.catClass}`}>{featured.cat}</span>
                <span className="body-sm" style={{ color:'var(--ink-muted)' }}>{featured.date} · {featured.rt} read</span>
                <span className="chip chip-purple" style={{ marginLeft:'auto' }}>Featured</span>
              </div>
              <h3 className="display-sm" style={{ color:'var(--ink)', marginBottom:14 }}>{featured.title}</h3>
              <p className="body-md">{featured.excerpt}</p>
              <div style={{ display:'inline-flex', alignItems:'center', gap:6, marginTop:18, fontSize:13, fontWeight:600, color:'var(--purple)', fontFamily:"'Manrope',sans-serif" }}>Read article →</div>
            </div>
          </Link>

          {/* Grid */}
          <div className="posts" style={{ gridTemplateColumns:'repeat(3,1fr)' }}>
            {grid.map(post => {
              const color = ACCENT_COLORS[post.catClass] ?? 'var(--purple)';
              return (
                <Link key={post.slug} href={`/insights/${post.slug}`} className="post reveal">
                  <div className="post-accent" style={{ background:`linear-gradient(90deg,${color},${color}50)` }}></div>
                  <div className="post-body">
                    <span className={`chip-tag ${post.catClass}`}>{post.cat}</span>
                    <div className="display-sm" style={{ color:'var(--ink)', margin:'12px 0 8px', fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:'1rem' }}>{post.title}</div>
                    <p className="body-sm" style={{ flex:1 }}>{post.excerpt}</p>
                    <div style={{ fontSize:12, fontWeight:600, color, marginTop:14, fontFamily:"'Manrope',sans-serif" }}>{post.rt} read →</div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Subscribe */}
          <div className="reveal" style={{ marginTop:28, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--r-xl)', padding:'22px 28px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:18 }}>
            <div>
              <div style={{ fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:14, fontWeight:700, color:'var(--ink)', marginBottom:4 }}>Get new insights by email</div>
              <p className="body-sm">Thoughtful writing, no spam. Unsubscribe any time.</p>
            </div>
            <div style={{ display:'flex', gap:10 }}>
              <input type="email" placeholder="your@email.com" style={{ padding:'10px 16px', border:'1px solid var(--border)', borderRadius:'var(--r-md)', fontSize:14, fontFamily:"'Manrope',sans-serif", outline:'none', width:210, background:'#fff', color:'var(--ink)' }} />
              <button className="btn btn-primary btn-sm">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

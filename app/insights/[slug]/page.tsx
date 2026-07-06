import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { INSIGHTS, getAllSlugs, getInsightBySlug } from '@/data/insights';
import { INSIGHT_BODIES } from '@/data/insightBodies';

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllSlugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) return { title: 'Insight Not Found | Vyuhon' };
  return {
    title: `${insight.title} | Vyuhon`,
    description: insight.excerpt,
  };
}

const CHIP_COLORS: Record<string, string> = {
  purple: 'var(--purple)', teal: 'var(--teal)', blue: 'var(--blue)', amber: '#B45309', red: '#DC2626', '': '#DC2626',
};

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) notFound();

  const body = INSIGHT_BODIES[slug] || '<p>Article content coming soon.</p>';
  const chipColor = CHIP_COLORS[insight.catClass] ?? 'var(--purple)';
  const chipBg = insight.catClass ? `rgba(${insight.catClass==='teal'?'16,185,129':insight.catClass==='blue'?'59,130,246':insight.catClass==='amber'?'245,158,11':insight.catClass==='red'?'239,68,68':'139,92,246'},0.08)` : 'rgba(239,68,68,0.08)';

  // related posts (same category, excluding current)
  const related = INSIGHTS.filter(i => i.slug !== slug && i.cat === insight.cat).slice(0, 3);

  return (
    <>
      <section className="hero-short" style={{ background:'linear-gradient(160deg,#09090F,#0A0C18 60%,#08100F)', minHeight:340 }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 55% 60% at 65% 30%,rgba(139,92,246,0.2),rgba(59,130,246,0.08),transparent 70%)', pointerEvents:'none' }}></div>
        <div className="grid-bg" style={{ position:'absolute', inset:0 }}></div>
        <div className="container" style={{ position:'relative', zIndex:1, paddingTop:32 }}>
          <Link href="/insights" style={{ display:'inline-flex', alignItems:'center', gap:8, fontFamily:"'Manrope',sans-serif", fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.45)', marginBottom:28, transition:'color .2s' }}
            >
            ← Back to Insights
          </Link>
          <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20, flexWrap:'wrap' }}>
            <span style={{ fontSize:11, fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:chipColor, fontFamily:"'Manrope',sans-serif", background:chipBg, padding:'4px 10px', borderRadius:100 }}>
              {insight.cat}
            </span>
            <span style={{ fontSize:13, color:'rgba(255,255,255,0.42)', fontFamily:"'Manrope',sans-serif" }}>{insight.date} · {insight.rt} read · Vyuhon Team</span>
          </div>
          <h1 className="display-lg" style={{ color:'#fff', maxWidth:820, lineHeight:1.08 }}>{insight.title}</h1>
        </div>
      </section>

      <section className="sec-white">
        <div className="container">
          <div style={{ maxWidth:720, margin:'0 auto', padding:'8px 0 40px' }}>
            <div dangerouslySetInnerHTML={{ __html: body }} />
            <div style={{ marginTop:48, paddingTop:32, borderTop:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
              <Link href="/insights" className="btn btn-outline btn-sm">← Back to Insights</Link>
              <Link href="/contact" className="btn btn-primary btn-sm">Talk to Vyuhon →</Link>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div style={{ maxWidth:720, margin:'0 auto', paddingBottom:40 }}>
              <div style={{ borderTop:'1px solid var(--border)', paddingTop:40, marginTop:8 }}>
                <h3 className="display-sm" style={{ color:'var(--ink)', marginBottom:24 }}>Related Insights</h3>
                <div style={{ display:'grid', gridTemplateColumns:`repeat(${related.length},1fr)`, gap:14 }}>
                  {related.map(r => (
                    <Link key={r.slug} href={`/insights/${r.slug}`} className="post">
                      <div className="post-accent" style={{ background:`linear-gradient(90deg,${CHIP_COLORS[r.catClass]??'var(--purple)'},transparent)` }}></div>
                      <div className="post-body">
                        <span className={`chip-tag ${r.catClass}`}>{r.cat}</span>
                        <div className="display-sm" style={{ color:'var(--ink)', margin:'10px 0 8px', fontFamily:"'Plus Jakarta Sans',sans-serif", fontSize:'0.95rem' }}>{r.title}</div>
                        <div style={{ fontSize:12, fontWeight:600, color:CHIP_COLORS[r.catClass]??'var(--purple)', marginTop:12, fontFamily:"'Manrope',sans-serif" }}>{r.rt} read →</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import CTABanner from '@/components/ui/CTABanner';

export const metadata: Metadata = {
  title: 'AI Platform | Vyuhon',
  description: 'The complete AI solution — infrastructure, deployment, and everything in between. Built to transform organisations from first proof-of-concept to full-scale operation.',
};

const FEATURES = [
  { id:'agents', icon:'🤖', chip:'AI Agents', chipClass:'chip-purple', title:'Intelligent Agent Orchestration', body:'Deploy, manage and monitor AI agents across your business processes. Multi-agent coordination, tool calling, memory management and human-in-the-loop workflows — built for enterprise reliability.', tags:['LangChain','AutoGen','RAG','Custom Agents'], span:2 },
  { id:'monitor', icon:'📊', chip:'Observability', chipClass:'chip-teal', title:'Real-time AI Monitoring', body:'Track model performance, data drift, latency and business KPIs with automated alerting before issues reach production.', code: true, span:1 },
  { id:'data', icon:'🗄️', chip:'Data', chipClass:'chip-blue', title:'Unified Data Layer', body:'Consistent data pipelines from ingestion through feature serving. Point-in-time correct retrieval across training and production environments.', span:1 },
  { id:'eval', icon:'📈', chip:'Evaluation', chipClass:'chip-purple', title:'LLM Evaluation Suite', body:'Automated benchmarking for RAG pipelines, factual accuracy, safety and domain-specific quality metrics — at scale, before and after deployment.', span:1 },
  { id:'deploy', icon:'⚡', chip:'Deployment', chipClass:'chip-teal', title:'One-Click Inference Serving', body:'Optimised inference containers with auto-scaling, model caching and request batching — consistent throughput from day one.', span:1 },
];

const DELIVERY_STAGES = [
  { n:'01', name:'Assess & Plan', desc:'AI readiness, data audit, phased roadmap' },
  { n:'02', name:'Architect & Design', desc:'AI architecture, pipelines, integration layer' },
  { n:'03', name:'Build & Integrate', desc:'Models, workflows, tested against live systems' },
  { n:'04', name:'Deploy & Adopt', desc:'Production rollout, change management, enablement' },
  { n:'05', name:'Optimise & Scale', desc:'Monitoring, model improvement, expansion' },
];

const CAPABILITIES = [
  'LLM & GenAI Integration','AI Agent Deployment','Process Automation',
  'Enterprise AI Augmentation','AI-Powered Analytics','Custom Model Fine-Tuning',
  'RAG Pipeline Architecture','AI Governance & Compliance',
];

export default function AIPlatformPage() {
  return (
    <>
      {/* HERO */}
      <section className="hero-short" style={{ background:'linear-gradient(165deg,#07060F,#09091A 50%,#070B14)' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 65% 60% at 65% 40%,rgba(16,185,129,0.14),rgba(59,130,246,0.08),transparent 75%)', pointerEvents:'none' }}></div>
        <div style={{ position:'absolute', pointerEvents:'none', width:800, height:600, top:'-12%', right:'-12%', background:'radial-gradient(ellipse,rgba(88,46,200,0.3),transparent 65%)', filter:'blur(2px)' }}></div>
        <div className="grid-bg" style={{ position:'absolute', inset:0 }}></div>
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div className="eyebrow-dark eyebrow-teal" style={{ marginBottom:18 }}>Vyuhon AI Platform</div>
          <h1 className="display-lg" style={{ color:'#fff', marginBottom:22 }}>AI built into your business.<br /><span className="tg-hero">From architecture to adoption.</span></h1>
          <p className="body-lg" style={{ color:'rgba(255,255,255,0.48)', maxWidth:580, marginBottom:10 }}>
            Most AI initiatives end at proof of concept. Vyuhon&apos;s AI Platform is the complete solution — the infrastructure that powers intelligent systems <em style={{ color:'rgba(255,255,255,0.65)' }}>and</em> the end-to-end delivery that puts them to work in your organisation.
          </p>
          <p className="body-md" style={{ color:'rgba(255,255,255,0.36)', maxWidth:520, marginBottom:36 }}>One platform. One team. Strategy to production to continuous optimisation.</p>
          <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
            <Link href="/contact" className="btn btn-teal btn-lg">Request a Demo</Link>
            <Link href="/contact" className="btn btn-outline-white btn-lg">Talk to our AI team</Link>
          </div>
        </div>
      </section>

      {/* Three-phase connector */}
      <section className="sec-white" style={{ paddingTop:56, paddingBottom:0 }}>
        <div className="container">
          <p className="body-md reveal" style={{ maxWidth:640, marginBottom:40 }}>The Vyuhon AI Platform spans the complete AI lifecycle — from the infrastructure layer that runs your models, through the implementation methodology that deploys them, to the ongoing optimisation that keeps them performing.</p>
          <div className="reveal" style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:1, background:'var(--border)', border:'1px solid var(--border)', borderRadius:'var(--r-xl)', overflow:'hidden' }}>
            {[
              { n:'01', title:'Build the foundation', desc:'Enterprise AI infrastructure — agent orchestration, data pipelines, model serving and monitoring — configured for your environment.' },
              { n:'02', title:'Deploy into production', desc:'Architecture, integration, testing, rollout and adoption — so AI doesn\'t just work in a demo, it works in your organisation.' },
              { n:'03', title:'Optimise and scale', desc:'Continuous monitoring, model improvement and expansion across functions — the platform keeps getting better as your business grows.' },
            ].map(p => (
              <div key={p.n} style={{ background:'#fff', padding:'28px 26px', borderLeft: p.n !== '01' ? '1px solid var(--border)' : 'none' }}>
                <div className="pillar-num">{p.n}</div>
                <div className="pillar-title" style={{ marginBottom:8 }}>{p.title}</div>
                <p className="body-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="sec-white" style={{ paddingTop:72 }}>
        <div className="container">
          <div className="sec-head" style={{ marginBottom:48 }}>
            <div>
              <div className="eyebrow reveal" style={{ display:'inline-flex' }}>The Technology Layer</div>
              <h2 className="display-md reveal" style={{ marginTop:12, color:'var(--ink)' }}>What powers every<br />AI engagement we run</h2>
            </div>
            <p className="body-md sec-head-right reveal">Battle-tested components that handle the hardest parts of enterprise AI — so your team can focus on the outcomes.</p>
          </div>

          <div className="feat-grid">
            {FEATURES.map(f => (
              <div key={f.id} className={`feat reveal${f.span === 2 ? '' : ''}`} style={f.span === 2 ? { gridColumn:'1/span 2' } : {}}>
                <div className="feat-icon" style={{ background: f.id==='agents'?'rgba(139,92,246,0.08)':f.id==='monitor'?'rgba(16,185,129,0.08)':f.id==='data'?'rgba(59,130,246,0.08)':f.id==='eval'?'rgba(139,92,246,0.08)':'rgba(16,185,129,0.08)', fontSize:22 }}>
                  {f.icon}
                </div>
                <span className={`chip ${f.chipClass}`} style={{ marginBottom:14, display:'inline-flex' }}>{f.chip}</span>
                <h3 className="display-sm" style={{ color:'var(--ink)', marginBottom:10 }}>{f.title}</h3>
                <p className="body-sm">{f.body}</p>
                {f.tags && <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginTop:14 }}>{f.tags.map(t=><span key={t} className="chip chip-purple">{t}</span>)}</div>}
                {f.code && <div className="code-block"><span style={{ color:'var(--ink-soft)' }}>p50: 12ms · p95: 38ms · p99: 67ms</span><br /><span style={{ color:'#059669', fontWeight:600 }}>✓ Drift score: 0.021 — Healthy</span></div>}
              </div>
            ))}

            {/* Wide integration card */}
            <div className="feat wide reveal">
              <div>
                <div className="feat-icon" style={{ background:'rgba(139,92,246,0.08)', fontSize:22 }}>🔗</div>
                <span className="chip chip-purple" style={{ marginBottom:14, display:'inline-flex' }}>Integrations</span>
                <h3 className="display-sm" style={{ color:'var(--ink)', marginBottom:10 }}>Connects to your existing stack</h3>
                <p className="body-sm">Native connectors for Snowflake, Databricks, dbt, Airflow, Kafka and all major cloud data warehouses — no custom integration work required.</p>
              </div>
              <div>
                <div className="feat-icon" style={{ background:'rgba(245,158,11,0.08)', fontSize:22 }}>🏛️</div>
                <span className="chip chip-amber" style={{ marginBottom:14, display:'inline-flex' }}>Governance</span>
                <h3 className="display-sm" style={{ color:'var(--ink)', marginBottom:10 }}>AI Governance & Compliance</h3>
                <p className="body-sm">Policy enforcement, model lineage tracking, explainability controls and compliance reporting — so AI works within your organisation&apos;s rules, not around them.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE DELIVER IT */}
      <section id="implementation" style={{ background:'var(--dark)', padding:'88px 0', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', pointerEvents:'none', width:700, height:400, top:'-10%', left:'50%', transform:'translateX(-50%)', background:'radial-gradient(ellipse,rgba(139,92,246,0.18),transparent 65%)', filter:'blur(2px)' }}></div>
        <div className="grid-bg" style={{ position:'absolute', inset:0 }}></div>
        <div className="container" style={{ position:'relative', zIndex:1 }}>
          <div className="sec-head" style={{ marginBottom:40 }}>
            <div>
              <div className="eyebrow-dark reveal" style={{ marginBottom:12 }}>How We Deliver It</div>
              <h2 className="display-md reveal" style={{ color:'#fff' }}>The platform doesn&apos;t sit in a demo.<br /><span className="tg-hero">It lives in your organisation.</span></h2>
            </div>
            <p className="sec-head-right reveal" style={{ color:'rgba(255,255,255,0.42)', fontSize:'0.9rem', lineHeight:1.75 }}>Every engagement follows a disciplined five-stage process to get AI from architecture into production — and keep it improving.</p>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:1, background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'var(--r-xl)', overflow:'hidden' }}>
            {DELIVERY_STAGES.map(s => (
              <div key={s.n} className="jstep reveal" style={{ padding:'28px 22px' }}>
                <span className="jnum">{s.n}</span>
                <span className="jname">{s.name}</span>
                <p style={{ fontSize:12, color:'rgba(255,255,255,0.35)', lineHeight:1.6, marginTop:10 }}>{s.desc}</p>
                <div className="jbar" style={{ width:'50%' }}></div>
              </div>
            ))}
          </div>

          <div style={{ marginTop:56 }}>
            <p className="body-sm reveal" style={{ color:'rgba(255,255,255,0.38)', marginBottom:18, letterSpacing:'0.02em' }}>What we put into production:</p>
            <div className="reveal" style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
              {CAPABILITIES.map(c => (
                <span key={c} className="chip chip-dark" style={{ padding:'8px 16px', fontSize:12 }}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="AI in production. Not just in a pilot."
        subtitle="Let's talk about where you are, what you're working with, and what it would look like to get AI running in your organisation."
        primaryLabel="Request a Demo →"
        primaryHref="/contact"
      />
    </>
  );
}

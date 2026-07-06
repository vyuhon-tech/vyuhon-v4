import Link from 'next/link';
import VyuhonLogo from '@/components/ui/VyuhonLogo';

const FOOTER_SERVICES = [
  'Strategy & Advisory','Product & Innovation','Experience Design',
  'AI & Data','Engineering','Enterprise Implementation','Managed Services',
];

export default function Footer() {
  return (
    <footer>
      <div className="fg1"></div>
      <div className="fg2"></div>
      <div className="fg3"></div>

      <div className="container">
        {/* CTA Strip */}
        <div className="f-cta">
          <div className="f-cta-left">
            <div className="f-cta-label">From Strategy to Scale</div>
            <div className="f-cta-head">Ready to transform<br />your business?</div>
            <p className="f-cta-sub">One honest conversation is all it takes to find out where Vyuhon can add the most value.</p>
          </div>
          <div className="f-cta-right">
            <a className="f-cta-email" href="mailto:hello@vyuhon.com">
              <span className="dot" style={{ width:7, height:7, borderRadius:'50%', background:'var(--teal)', display:'inline-block', animation:'ping-dot 2.4s ease-in-out infinite', flexShrink:0 }}></span>
              hello@vyuhon.com
              <span style={{ opacity:0.6, fontSize:'1.1rem' }}>↗</span>
            </a>
            <Link href="/contact" className="btn btn-primary btn-sm" style={{ alignSelf:'stretch', justifyContent:'center' }}>
              Start a Conversation →
            </Link>
          </div>
        </div>

        {/* Main nav */}
        <div className="f-main">
          <div className="f-brand2">
            <VyuhonLogo variant="footer" width={104} />
            <p>AI-First Business Transformation Partner — strategy, design, engineering and AI under one roof.</p>
            <div className="f-tag" style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.22)', marginTop:8 }}>From Strategy to Scale. One Trusted Partner.</div>
            <div className="f-socials2">
              <a className="f-soc2" href="https://www.linkedin.com/company/vyuhon/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a className="f-soc2" href="https://www.instagram.com/vyuhon" target="_blank" rel="noopener noreferrer" title="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
              </a>
              <a className="f-soc2" href="https://x.com/vyuhon" target="_blank" rel="noopener noreferrer" title="X">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          <div className="f-nav-col">
            <h6>Services</h6>
            {FOOTER_SERVICES.map(s => <Link key={s} href="/services">{s}</Link>)}
          </div>

          <div className="f-nav-col">
            <h6>AI Platform</h6>
            <Link href="/ai-platform">AI Platform Overview</Link>
            <Link href="/ai-platform#implementation">AI Implementation</Link>
            <h6 style={{ marginTop: 24 }}>Company</h6>
            <Link href="/about">About Us</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="f-nav-col">
            <h6>Get in touch</h6>
            <a href="mailto:hello@vyuhon.com">hello@vyuhon.com</a>
            <div style={{ marginTop: 20, padding: 16, background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.14)', borderRadius: 'var(--r-lg)' }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 6, fontFamily: "'Manrope',sans-serif" }}>Bengaluru, India</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)', fontFamily: "'Manrope',sans-serif", lineHeight: 1.5 }}>Remote-first · MSME Registered</div>
            </div>
          </div>
        </div>
      </div>

      {/* Wordmark */}
      <div className="f-wordmark-wrap">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="f-wordmark" style={{ width: '100%' }}>VYUHON</span>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '18px 0', position: 'relative', zIndex: 2 }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
            <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.28)', fontFamily: "'Manrope',sans-serif" }}>© {new Date().getFullYear()} Vyuhon. All rights reserved.</span>
            <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.28)', fontFamily: "'Manrope',sans-serif" }}>MSME Registered · Government of India</span>
          </div>
          <div style={{ display: 'flex', gap: 16 }}>
            <a href="#" style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.28)', fontFamily: "'Manrope',sans-serif" }}>Privacy Policy</a>
            <a href="#" style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.28)', fontFamily: "'Manrope',sans-serif" }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

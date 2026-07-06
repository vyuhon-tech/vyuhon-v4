import Link from 'next/link';

interface CTABannerProps {
  title: string;
  subtitle?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTABanner({ title, subtitle, primaryLabel, primaryHref, secondaryLabel, secondaryHref }: CTABannerProps) {
  return (
    <section className="sec-white" style={{ paddingTop: 80, paddingBottom: 88 }}>
      <div className="container">
        <div className="cta-box reveal">
          <div className="cta-inner">
            <h2 className="display-md" style={{ color: '#fff', maxWidth: 480 }}>{title}</h2>
            {subtitle && <p className="body-md" style={{ color: 'rgba(255,255,255,0.45)', marginTop: 12 }}>{subtitle}</p>}
          </div>
          <div className="cta-right" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href={primaryHref} className="btn btn-primary btn-lg">{primaryLabel}</Link>
            {secondaryLabel && secondaryHref && (
              <Link href={secondaryHref} className="btn btn-outline-white btn-lg">{secondaryLabel}</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

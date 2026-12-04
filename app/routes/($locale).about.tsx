import {Link} from 'react-router';
import type {Route} from './+types/about';

export const meta: Route.MetaFunction = () => {
  return [{title: 'About the Gallery | Fine Art & Paintings'}];
};

export default function AboutGallery() {
  return (
    <div className="gallery-pdp">
      {/* Section 1: Hero */}
      <section className="gallery-hero-banner">
        <div className="gallery-hero-orb" style={{top: '-90px', left: '-60px'}} />
        <span className="gallery-badge" style={{color: '#f7c96e'}}>
          <span className="gallery-live-dot" />
          Our Story &amp; Vision
        </span>
        <h1>Where Texture, Light &amp; Emotion Meet Canvas</h1>
        <p>
          Founded as an independent fine-art studio, we create original oil and
          acrylic paintings designed to anchor modern living spaces with warmth,
          depth, and timeless character.
        </p>
      </section>

      {/* Section 2: Studio Philosophy */}
      <section className="gallery-section gallery-3d-stage">
        <span className="gallery-badge">Studio Philosophy</span>
        <h2 style={{fontSize: '2rem', marginBottom: '1.75rem'}}>
          Crafted Slowly, Built to Last Generations
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Original Works Only
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Every painting is hand-crafted from the first charcoal sketch to
              the final archival varnish—never mass-produced.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Curated Exhibitions
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Our seasonal collections explore architectural minimalism, coastal
              atmospheres, and expressive impasto textures.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Private Collectors
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Trusted by interior designers, boutique hotels, and private
              collectors worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Studio Timeline */}
      <section className="gallery-section gallery-3d-stage">
        <span className="gallery-badge">From Studio to Wall</span>
        <h2 style={{fontSize: '2rem', marginBottom: '1.75rem'}}>
          How Every Painting Comes Alive
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card gallery-3d-card">
            <span className="gallery-badge">01 • Foundation</span>
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Raw Belgian Linen
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Hand-stretched over museum-grade stretcher bars and primed with
              three coats of archival gesso.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <span className="gallery-badge">02 • Layering</span>
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Impasto &amp; Glazes
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Weeks of palette-knife texture and translucent oil glazes build
              depth that shifts with natural light.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <span className="gallery-badge">03 • Signature</span>
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Varnish &amp; Certificate
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Sealed against UV rays, signed on the verso, and paired with a
              numbered Certificate of Authenticity.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Gallery Metrics */}
      <section className="gallery-section gallery-3d-stage">
        <span className="gallery-badge">Global Footprint</span>
        <div className="gallery-section-grid">
          <div className="gallery-card gallery-3d-card" style={{textAlign: 'center'}}>
            <h3 style={{fontSize: '2.25rem', color: 'var(--gallery-accent-bright)'}}>
              420+
            </h3>
            <p style={{color: 'var(--gallery-muted)'}}>Original Works Placed</p>
          </div>
          <div className="gallery-card gallery-3d-card" style={{textAlign: 'center'}}>
            <h3 style={{fontSize: '2.25rem', color: 'var(--gallery-accent-bright)'}}>
              28
            </h3>
            <p style={{color: 'var(--gallery-muted)'}}>Countries Shipped Worldwide</p>
          </div>
          <div className="gallery-card gallery-3d-card" style={{textAlign: 'center'}}>
            <h3 style={{fontSize: '2.25rem', color: 'var(--gallery-accent-bright)'}}>
              14-Day
            </h3>
            <p style={{color: 'var(--gallery-muted)'}}>Collector Home Trial</p>
          </div>
        </div>
      </section>

      {/* Section 5: CTA */}
      <section
        className="gallery-hero-banner"
        style={{marginTop: '4rem', padding: '3.5rem 2rem', textAlign: 'center'}}
      >
        <h2 style={{fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', marginBottom: '1rem'}}>
          Explore Available Original Paintings
        </h2>
        <p style={{margin: '0 auto 2rem'}}>
          Discover works ready to ship today from our studio archive.
        </p>
        <Link to="/collections/all" className="gallery-btn-primary">
          Browse Gallery →
        </Link>
      </section>
    </div>
  );
}

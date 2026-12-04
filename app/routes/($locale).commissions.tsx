import {Link} from 'react-router';
import type {Route} from './+types/commissions';

export const meta: Route.MetaFunction = () => {
  return [{title: 'Custom Commissions | Fine Art & Paintings'}];
};

export default function Commissions() {
  return (
    <div className="gallery-pdp">
      {/* Section 1: Hero */}
      <section className="gallery-hero-banner">
        <div className="gallery-hero-orb" style={{bottom: '-80px', right: '-40px'}} />
        <span className="gallery-badge" style={{color: '#f7c96e'}}>
          <span className="gallery-live-dot" />
          Bespoke Artwork
        </span>
        <h1>Commission a Custom Painting</h1>
        <p>
          Looking for a specific size, palette, or mood to fit your space?
          Collaborate directly with our studio to bring a one-of-a-kind piece
          to life.
        </p>
      </section>

      {/* Section 2: 3-Step Process */}
      <section className="gallery-section gallery-3d-stage">
        <span className="gallery-badge">How It Works</span>
        <h2 style={{fontSize: '2rem', marginBottom: '1.75rem'}}>
          Three Simple Steps to Your Custom Piece
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card gallery-3d-card">
            <span className="gallery-badge">Step 01</span>
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Share Your Space
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Send us your wall dimensions, room photos, and preferred color
              palette or reference paintings.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <span className="gallery-badge">Step 02</span>
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Concept &amp; Preview
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              We prepare a composition study and share studio progress photos
              before final varnishing.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <span className="gallery-badge">Step 03</span>
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Crate &amp; Deliver
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Your finished painting is signed, framed to order, and shipped
              insured directly to your door.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Sizing & Framing Options */}
      <section className="gallery-section gallery-3d-stage">
        <span className="gallery-badge">Dimensions &amp; Framing</span>
        <h2 style={{fontSize: '2rem', marginBottom: '1.75rem'}}>
          Popular Commission Formats
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Statement Large (48&Prime; × 60&Prime;)
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Ideal above sofas, dining tables, or double-height entryways.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Architectural Diptych
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Two-panel balanced composition crafted for wide modern walls.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Floating Hardwood Frames
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Choose natural white oak, smoked walnut, or matte gallery black.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Collector Guarantee */}
      <section className="gallery-section gallery-3d-stage">
        <span className="gallery-badge">Peace of Mind</span>
        <h2 style={{fontSize: '2rem', marginBottom: '1.75rem'}}>
          Commission Approval Guarantee
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Studio Video Walkthrough
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Review your painting in natural daylight via HD video before
              crating.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Complimentary Revisions
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Fine-tune tonal balance or texture highlights prior to final
              varnish.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              4–6 Week Turnaround
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Dedicated studio timeline with milestone updates every week.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: CTA */}
      <section
        className="gallery-hero-banner"
        style={{marginTop: '4rem', padding: '3.5rem 2rem', textAlign: 'center'}}
      >
        <h2 style={{fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', marginBottom: '1rem'}}>
          Ready to Create Something One-of-a-Kind?
        </h2>
        <p style={{margin: '0 auto 2rem'}}>
          Browse our current collection for inspiration or reserve a studio
          commission slot.
        </p>
        <Link to="/collections/all" className="gallery-btn-primary">
          View Inspiration Archive →
        </Link>
      </section>
    </div>
  );
}

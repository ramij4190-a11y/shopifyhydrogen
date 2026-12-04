import type {Route} from './+types/commissions';

export const meta: Route.MetaFunction = () => {
  return [{title: 'Custom Commissions | Fine Art & Paintings'}];
};

export default function Commissions() {
  return (
    <div className="gallery-pdp">
      <div className="gallery-page-hero">
        <span className="gallery-badge">Bespoke Artwork</span>
        <h1>Commission a Custom Painting</h1>
        <p>
          Looking for a specific size, palette, or mood to fit your space?
          Collaborate directly with our studio to bring a one-of-a-kind piece
          to life.
        </p>
      </div>

      <section className="gallery-section">
        <span className="gallery-badge">How It Works</span>
        <h2 style={{fontSize: '1.85rem', marginBottom: '1.75rem'}}>
          Three Simple Steps to Your Custom Piece
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card">
            <span className="gallery-badge">Step 01</span>
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Share Your Space
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Send us your wall dimensions, room photos, and preferred color
              palette or reference paintings.
            </p>
          </div>
          <div className="gallery-card">
            <span className="gallery-badge">Step 02</span>
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Concept &amp; Preview
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              We prepare a composition study and share studio progress photos
              before final varnishing.
            </p>
          </div>
          <div className="gallery-card">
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
    </div>
  );
}

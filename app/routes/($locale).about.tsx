import type {Route} from './+types/about';

export const meta: Route.MetaFunction = () => {
  return [{title: 'About the Gallery | Fine Art & Paintings'}];
};

export default function AboutGallery() {
  return (
    <div className="gallery-pdp">
      <div className="gallery-page-hero">
        <span className="gallery-badge">Our Story</span>
        <h1>Where Texture, Light &amp; Emotion Meet Canvas</h1>
        <p>
          Founded as an independent fine-art studio, we create original oil and
          acrylic paintings designed to anchor modern living spaces with warmth,
          depth, and timeless character.
        </p>
      </div>

      <section className="gallery-section">
        <span className="gallery-badge">Studio Philosophy</span>
        <h2 style={{fontSize: '1.85rem', marginBottom: '1.75rem'}}>
          Crafted Slowly, Built to Last Generations
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Original Works Only
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Every painting is hand-crafted from the first charcoal sketch to
              the final archival varnish—never mass-produced.
            </p>
          </div>
          <div className="gallery-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Curated Exhibitions
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Our seasonal collections explore architectural minimalism, coastal
              atmospheres, and expressive impasto textures.
            </p>
          </div>
          <div className="gallery-card">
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
    </div>
  );
}

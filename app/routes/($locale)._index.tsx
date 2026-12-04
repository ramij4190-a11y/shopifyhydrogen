import {Await, useLoaderData, Link} from 'react-router';
import type {Route} from './+types/_index';
import {Suspense} from 'react';
import {Image} from '@shopify/hydrogen';
import type {
  FeaturedCollectionFragment,
  RecommendedProductsQuery,
} from 'storefrontapi.generated';
import {ProductItem} from '~/components/ProductItem';
import {MockShopNotice} from '~/components/MockShopNotice';

export const meta: Route.MetaFunction = () => {
  return [{title: 'Hydrogen | Home'}];
};

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context}: Route.LoaderArgs) {
  const [{collections}] = await Promise.all([
    context.storefront.query(FEATURED_COLLECTION_QUERY),
    // Add other queries here, so that they are loaded in parallel
  ]);

  return {
    isShopLinked: Boolean(context.env.PUBLIC_STORE_DOMAIN),
    featuredCollection: collections.nodes[0],
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: Route.LoaderArgs) {
  const recommendedProducts = context.storefront
    .query(RECOMMENDED_PRODUCTS_QUERY)
    .catch((error: Error) => {
      // Log query errors, but don't throw them so the page can still render
      console.error(error);
      return null;
    });

  return {
    recommendedProducts,
  };
}

export default function Homepage() {
  const data = useLoaderData<typeof loader>();
  return (
    <div className="home" style={{maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem'}}>
      {/* Section 1: Luxury Gallery Hero */}
      <section className="gallery-hero-banner">
        <div className="gallery-hero-orb" style={{top: '-80px', right: '-60px'}} />
        <span className="gallery-badge" style={{color: '#f7c96e'}}>
          <span className="gallery-live-dot" />
          Curated Fine Art Gallery
        </span>
        <h1>Original Paintings Crafted for Timeless Spaces</h1>
        <p>
          Explore hand-painted oil and acrylic works on Belgian linen,
          individually signed and delivered worldwide in museum-grade crating.
        </p>
        <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
          <Link to="/collections/all" className="gallery-btn-primary">
            Explore Collection
          </Link>
          <Link to="/commissions" className="gallery-btn-outline">
            Request Commission
          </Link>
        </div>
      </section>

      <div className="gallery-marquee" aria-hidden="true">
        <div className="gallery-marquee-track">
          <span>Original Oil &amp; Acrylics</span>
          <span>•</span>
          <span>Museum-Grade Framing</span>
          <span>•</span>
          <span>Signed Certificate of Authenticity</span>
          <span>•</span>
          <span>Worldwide Insured Crating</span>
          <span>•</span>
          <span>Bespoke Commissions</span>
          <span>•</span>
          <span>Original Oil &amp; Acrylics</span>
          <span>•</span>
          <span>Museum-Grade Framing</span>
          <span>•</span>
          <span>Signed Certificate of Authenticity</span>
          <span>•</span>
          <span>Worldwide Insured Crating</span>
          <span>•</span>
          <span>Bespoke Commissions</span>
        </div>
      </div>

      {data.isShopLinked ? null : <MockShopNotice />}

      {/* Section 2: Featured Collection */}
      <FeaturedCollection collection={data.featuredCollection} />

      {/* Inephos-Style: Shop by Space */}
      <section className="gallery-section gallery-3d-stage" style={{marginTop: '3rem'}}>
        <span className="gallery-badge">Curated by Interior</span>
        <h2 style={{fontSize: '2rem', marginBottom: '1.75rem'}}>
          Shop Wall Art by Space
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {[
            {
              space: 'Living Room',
              desc: 'Statement oversized canvases & modern abstract focal pieces.',
            },
            {
              space: 'Bedroom',
              desc: 'Calming coastal tones, botanicals & serene minimalist art.',
            },
            {
              space: 'Office & Study',
              desc: 'Focused typography, architectural forms & energizing palettes.',
            },
            {
              space: 'Puja & Meditation',
              desc: 'Sacred Vastu compositions, serene spiritual art & warm gold.',
            },
          ].map((item) => (
            <Link
              key={item.space}
              to="/collections/all"
              className="gallery-card gallery-3d-card"
              style={{textDecoration: 'none', display: 'block'}}
            >
              <span className="gallery-badge" style={{marginBottom: '0.4rem'}}>
                Space
              </span>
              <h3 style={{fontSize: '1.2rem', marginBottom: '0.45rem'}}>
                {item.space}
              </h3>
              <p style={{color: 'var(--gallery-muted)', fontSize: '0.9rem', lineHeight: 1.55}}>
                {item.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 3: Curated Paintings Grid */}
      <RecommendedProducts products={data.recommendedProducts} />

      {/* Section 4: 3D Gallery Craftsmanship */}
      <section className="gallery-section gallery-3d-stage">
        <span className="gallery-badge">The Studio Standard</span>
        <h2 style={{fontSize: '2rem', marginBottom: '1.75rem'}}>
          Museum-Grade Craftsmanship
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.2rem', marginBottom: '0.5rem'}}>
              Heavyweight Belgian Linen
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.65}}>
              Every canvas is hand-stretched over kiln-dried hardwood bars for
              lasting tension and archival permanence.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.2rem', marginBottom: '0.5rem'}}>
              Lightfast Oil Pigments
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.65}}>
              Richly textured impasto layers sealed with UV-protective varnish
              so colors stay luminous for decades.
            </p>
          </div>
          <div className="gallery-card gallery-3d-card">
            <h3 style={{fontSize: '1.2rem', marginBottom: '0.5rem'}}>
              Signed Provenance
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.65}}>
              Accompanied by a hand-signed Certificate of Authenticity and
              insured white-glove delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Collector Voices */}
      <section className="gallery-section gallery-3d-stage">
        <span className="gallery-badge">Collector Notes</span>
        <h2 style={{fontSize: '2rem', marginBottom: '1.75rem'}}>
          Trusted by Interior Designers &amp; Collectors
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card gallery-3d-card">
            <p style={{fontStyle: 'italic', lineHeight: 1.7, marginBottom: '1rem'}}>
              &ldquo;The depth of texture in person is extraordinary. It
              completely transformed our living room.&rdquo;
            </p>
            <strong>— Elena R., New York</strong>
          </div>
          <div className="gallery-card gallery-3d-card">
            <p style={{fontStyle: 'italic', lineHeight: 1.7, marginBottom: '1rem'}}>
              &ldquo;Seamless crating and delivery to London. The custom oak
              floating frame is museum quality.&rdquo;
            </p>
            <strong>— Marcus T., London</strong>
          </div>
          <div className="gallery-card gallery-3d-card">
            <p style={{fontStyle: 'italic', lineHeight: 1.7, marginBottom: '1rem'}}>
              &ldquo;Our commissioned diptych arrived ahead of schedule and
              matched our architectural palette perfectly.&rdquo;
            </p>
            <strong>— Studio K Architecture</strong>
          </div>
        </div>
      </section>

      {/* Section 6: Commissions Callout */}
      <section
        className="gallery-hero-banner"
        style={{marginTop: '4rem', padding: '3.5rem 2rem', textAlign: 'center'}}
      >
        <span className="gallery-badge" style={{color: '#d4b483'}}>
          Bespoke Artworks
        </span>
        <h2 style={{fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', color: '#faf8f5', marginBottom: '1rem'}}>
          Looking for a Custom Size or Palette?
        </h2>
        <p style={{margin: '0 auto 2rem', maxWidth: '580px'}}>
          Work directly with our studio to commission an original painting
          tailored to your exact wall dimensions and interior mood.
        </p>
        <Link to="/commissions" className="gallery-btn-primary">
          Start a Commission
        </Link>
      </section>
    </div>
  );
}

function FeaturedCollection({
  collection,
}: {
  collection: FeaturedCollectionFragment;
}) {
  if (!collection) return null;
  const image = collection?.image;
  return (
    <Link
      className="featured-collection"
      to={`/collections/${collection.handle}`}
    >
      {image && (
        <div className="featured-collection-image">
          <Image
            data={image}
            sizes="100vw"
            alt={image.altText || collection.title}
          />
        </div>
      )}
      <h1>{collection.title}</h1>
    </Link>
  );
}

function RecommendedProducts({
  products,
}: {
  products: Promise<RecommendedProductsQuery | null>;
}) {
  return (
    <section
      className="recommended-products"
      aria-labelledby="recommended-products"
    >
      <h2 id="recommended-products" style={{fontSize: '2rem', marginBottom: '1.5rem'}}>
        Curated Paintings
      </h2>
      <Suspense fallback={<div>Loading...</div>}>
        <Await resolve={products}>
          {(response) => (
            <div className="recommended-products-grid">
              {response
                ? response.products.nodes
                    .filter((product) => Boolean(product.featuredImage))
                    .map((product) => (
                      <ProductItem key={product.id} product={product} />
                    ))
                : null}
            </div>
          )}
        </Await>
      </Suspense>
      <br />
    </section>
  );
}

const FEATURED_COLLECTION_QUERY = `#graphql
  fragment FeaturedCollection on Collection {
    id
    title
    image {
      id
      url
      altText
      width
      height
    }
    handle
  }
  query FeaturedCollection($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    collections(first: 1, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...FeaturedCollection
      }
    }
  }
` as const;

const RECOMMENDED_PRODUCTS_QUERY = `#graphql
  fragment RecommendedProduct on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      id
      url
      altText
      width
      height
    }
  }
  query RecommendedProducts ($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 4, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...RecommendedProduct
      }
    }
  }
` as const;

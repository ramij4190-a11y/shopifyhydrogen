import {redirect, useLoaderData} from 'react-router';
import type {Route} from './+types/products.$handle';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductImage} from '~/components/ProductImage';
import {ProductForm} from '~/components/ProductForm';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';

export const meta: Route.MetaFunction = ({data}) => {
  return [
    {title: `Hydrogen | ${data?.product.title ?? ''}`},
    {
      rel: 'canonical',
      href: `/products/${data?.product.handle}`,
    },
  ];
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
async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Error('Expected product handle to be defined');
  }

  const [{product}] = await Promise.all([
    storefront.query(PRODUCT_QUERY, {
      variables: {handle, selectedOptions: getSelectedProductOptions(request)},
    }),
    // Add other queries here, so that they are loaded in parallel
  ]);

  if (!product?.id) {
    throw new Response(null, {status: 404});
  }

  // The API handle might be localized, so redirect to the localized handle
  redirectIfHandleIsLocalized(request, {handle, data: product});

  return {
    product,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context, params}: Route.LoaderArgs) {
  // Put any API calls that is not critical to be available on first page render
  // For example: product reviews, product recommendations, social feeds.

  return {};
}

export default function Product() {
  const {product} = useLoaderData<typeof loader>();

  // Optimistically selects a variant with given available variant information
  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  // Sets the search param to the selected variant without navigation
  // only when no search params are set in the url
  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

  // Get the product options array
  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  const {title, descriptionHtml} = product;

  return (
    <div className="gallery-pdp">
      <div className="gallery-pdp-grid">
        <div className="gallery-frame-wrap">
          <ProductImage image={selectedVariant?.image} />
        </div>

        <div className="product-main">
          <span className="gallery-badge">Original Fine Art</span>
          <h1 className="gallery-pdp-title">{title}</h1>
          <div className="gallery-pdp-price">
            <ProductPrice
              price={selectedVariant?.price}
              compareAtPrice={selectedVariant?.compareAtPrice}
            />
          </div>

          <ProductForm
            productOptions={productOptions}
            selectedVariant={selectedVariant}
          />

          <div className="gallery-specs">
            <div>
              <span className="gallery-spec-label">Medium</span>
              <span className="gallery-spec-value">Oil &amp; Acrylic on Canvas</span>
            </div>
            <div>
              <span className="gallery-spec-label">Authenticity</span>
              <span className="gallery-spec-value">Signed Certificate Included</span>
            </div>
            <div>
              <span className="gallery-spec-label">Presentation</span>
              <span className="gallery-spec-value">Gallery-Wrapped / Ready to Hang</span>
            </div>
            <div>
              <span className="gallery-spec-label">Shipping</span>
              <span className="gallery-spec-value">Insured Art-Crate Delivery</span>
            </div>
          </div>

          <div style={{marginTop: '1.5rem'}}>
            <p style={{marginBottom: '0.5rem'}}>
              <strong>Curator&apos;s Note</strong>
            </p>
            <div
              style={{lineHeight: 1.7, color: 'var(--gallery-muted)'}}
              dangerouslySetInnerHTML={{__html: descriptionHtml}}
            />
          </div>

          <div className="gallery-assurance">
            <div className="gallery-assurance-item">
              <span>✓</span>
              <span>14-Day Home Trial &amp; Hassle-Free Returns</span>
            </div>
            <div className="gallery-assurance-item">
              <span>✓</span>
              <span>UV-Protected Archival Varnish Finish</span>
            </div>
            <div className="gallery-assurance-item">
              <span>✓</span>
              <span>Hand-Signed by the Artist on Verso</span>
            </div>
          </div>
        </div>
      </div>

      <section className="gallery-section">
        <span className="gallery-badge">The Gallery Standard</span>
        <h2 style={{fontSize: '1.85rem', marginBottom: '1.75rem'}}>
          Museum-Grade Craftsmanship &amp; Care
        </h2>
        <div className="gallery-section-grid">
          <div className="gallery-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Archival Materials
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Painted on heavyweight Belgian linen with lightfast pigments
              designed to preserve vibrancy for generations.
            </p>
          </div>
          <div className="gallery-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              Custom Framing
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Every piece arrives wired and ready to hang, with optional solid
              oak or walnut floating frames.
            </p>
          </div>
          <div className="gallery-card">
            <h3 style={{fontSize: '1.15rem', marginBottom: '0.5rem'}}>
              White-Glove Delivery
            </h3>
            <p style={{color: 'var(--gallery-muted)', lineHeight: 1.6}}>
              Packaged in custom protective crating with full transit insurance
              to your doorstep worldwide.
            </p>
          </div>
        </div>
      </section>
        <br />
      </div>
      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              quantity: 1,
            },
          ],
        }}
      />
    </div>
  );
}

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
  }
` as const;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    encodedVariantExistence
    encodedVariantAvailability
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
      ...ProductVariant
    }
    adjacentVariants (selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    seo {
      description
      title
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
` as const;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
` as const;

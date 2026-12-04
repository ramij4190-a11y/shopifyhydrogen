import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import type {
  ProductItemFragment,
  CollectionItemFragment,
  RecommendedProductFragment,
} from 'storefrontapi.generated';
import {useVariantUrl} from '~/lib/variants';

export function ProductItem({
  product,
  loading,
}: {
  product:
    | CollectionItemFragment
    | ProductItemFragment
    | RecommendedProductFragment;
  loading?: 'eager' | 'lazy';
}) {
  const variantUrl = useVariantUrl(product.handle);
  const image = product.featuredImage;
  return (
    <Link
      className="product-item"
      key={product.id}
      prefetch="intent"
      to={variantUrl}
    >
      {image && (
        <div className="award-card-media">
          <Image
            alt={image.altText || product.title}
            aspectRatio="1/1"
            data={image}
            loading={loading}
            sizes="(min-width: 45em) 400px, 100vw"
          />
          <span className="award-card-cta">View Artwork →</span>
        </div>
      )}
      <h4 className="award-card-title">{product.title}</h4>
      <p
        style={{
          fontSize: '0.75rem',
          color: '#a1a1aa',
          margin: '0 0 0.4rem',
          letterSpacing: '0.04em',
        }}
      >
        Rolled or Framed Canvas • Ready to Hang
      </p>
      <div className="award-card-price">
        <Money data={product.priceRange.minVariantPrice} />
      </div>
    </Link>
  );
}

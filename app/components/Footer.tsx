import {Suspense} from 'react';
import {Await, NavLink} from 'react-router';
import type {FooterQuery, HeaderQuery} from 'storefrontapi.generated';

interface FooterProps {
  footer: Promise<FooterQuery | null>;
  header: HeaderQuery;
  publicStoreDomain: string;
}

export function Footer({
  footer: footerPromise,
  header,
  publicStoreDomain,
}: FooterProps) {
  return (
    <Suspense>
      <Await resolve={footerPromise}>
        {(footer) => (
          <footer className="gallery-footer">
            <div className="gallery-footer-inner">
              <div>
                <h4 style={{fontSize: '1.35rem', marginBottom: '0.75rem'}}>
                  {header.shop.name}
                </h4>
                <p style={{color: '#b5aea6', lineHeight: 1.7, fontSize: '0.92rem'}}>
                  An independent fine-art gallery dedicated to original oil and
                  acrylic paintings, museum-grade framing, and bespoke collector
                  commissions.
                </p>
              </div>

              <div>
                <h4>Gallery</h4>
                <NavLink to="/collections/all" prefetch="intent">
                  All Paintings
                </NavLink>
                <NavLink to="/about" prefetch="intent">
                  About the Studio
                </NavLink>
                <NavLink to="/commissions" prefetch="intent">
                  Custom Commissions
                </NavLink>
                <NavLink to="/search" prefetch="intent">
                  Search Archive
                </NavLink>
              </div>

              <div>
                <h4>Collector Care</h4>
                {footer?.menu && header.shop.primaryDomain?.url ? (
                  <FooterMenu
                    menu={footer.menu}
                    primaryDomainUrl={header.shop.primaryDomain.url}
                    publicStoreDomain={publicStoreDomain}
                  />
                ) : (
                  <>
                    <NavLink to="/policies/shipping-policy" prefetch="intent">
                      Art-Crate Shipping
                    </NavLink>
                    <NavLink to="/policies/refund-policy" prefetch="intent">
                      14-Day Home Trial
                    </NavLink>
                    <NavLink to="/policies/privacy-policy" prefetch="intent">
                      Privacy Policy
                    </NavLink>
                  </>
                )}
              </div>

              <div>
                <h4>Studio &amp; Viewing</h4>
                <p style={{color: '#b5aea6', lineHeight: 1.7, fontSize: '0.92rem'}}>
                  Private Gallery Viewings
                  <br />
                  Tuesday – Sunday, 10:00 AM – 6:00 PM
                  <br />
                  Worldwide Insured Delivery
                </p>
              </div>
            </div>

            <div className="gallery-footer-bottom">
              <span>
                © {new Date().getFullYear()} {header.shop.name}. All rights
                reserved.
              </span>
              <span>Original Fine Art • Signed &amp; Certified</span>
            </div>
          </footer>
        )}
      </Await>
    </Suspense>
  );
}

function FooterMenu({
  menu,
  primaryDomainUrl,
  publicStoreDomain,
}: {
  menu: FooterQuery['menu'];
  primaryDomainUrl: FooterProps['header']['shop']['primaryDomain']['url'];
  publicStoreDomain: string;
}) {
  return (
    <nav className="footer-menu" role="navigation">
      {(menu || FALLBACK_FOOTER_MENU).items.map((item) => {
        if (!item.url) return null;
        // if the url is internal, we strip the domain
        const url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          item.url.includes(primaryDomainUrl)
            ? new URL(item.url).pathname
            : item.url;
        const isExternal = !url.startsWith('/');
        return isExternal ? (
          <a href={url} key={item.id} rel="noopener noreferrer" target="_blank">
            {item.title}
          </a>
        ) : (
          <NavLink
            end
            key={item.id}
            prefetch="intent"
            style={activeLinkStyle}
            to={url}
          >
            {item.title}
          </NavLink>
        );
      })}
    </nav>
  );
}

const FALLBACK_FOOTER_MENU = {
  id: 'gid://shopify/Menu/199655620664',
  items: [
    {
      id: 'gid://shopify/MenuItem/461633060920',
      resourceId: 'gid://shopify/ShopPolicy/23358046264',
      tags: [],
      title: 'Privacy Policy',
      type: 'SHOP_POLICY',
      url: '/policies/privacy-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633093688',
      resourceId: 'gid://shopify/ShopPolicy/23358013496',
      tags: [],
      title: 'Refund Policy',
      type: 'SHOP_POLICY',
      url: '/policies/refund-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633126456',
      resourceId: 'gid://shopify/ShopPolicy/23358111800',
      tags: [],
      title: 'Shipping Policy',
      type: 'SHOP_POLICY',
      url: '/policies/shipping-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633159224',
      resourceId: 'gid://shopify/ShopPolicy/23358079032',
      tags: [],
      title: 'Terms of Service',
      type: 'SHOP_POLICY',
      url: '/policies/terms-of-service',
      items: [],
    },
  ],
};

function activeLinkStyle({
  isActive,
  isPending,
}: {
  isActive: boolean;
  isPending: boolean;
}) {
  return {
    fontWeight: isActive ? 'bold' : undefined,
    color: isPending ? 'grey' : 'white',
  };
}

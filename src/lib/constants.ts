const CHECKOUT_URL = 'https://pay.hotmart.com/M105027701P?off=7bcoebkz&checkoutMode=10';

// Carries the ad that brought the visitor to Hotmart: src/sck show up on the sale,
// and fbclid lets the pixel on the checkout tie the purchase to the ad click.
function buildPayLink(search: string): string {
  const incoming = new URLSearchParams(search);
  const url = new URL(CHECKOUT_URL);
  const origin = ['utm_source', 'utm_campaign', 'utm_content']
    .map((key) => (incoming.get(key) ?? '').replace(/[^\w-]/g, ''))
    .filter(Boolean)
    .join('_')
    .slice(0, 100);
  if (origin) {
    url.searchParams.set('src', origin);
    url.searchParams.set('sck', origin);
  }
  const fbclid = incoming.get('fbclid');
  if (fbclid) url.searchParams.set('fbclid', fbclid);
  return url.href;
}

export const PAY_LINK = buildPayLink(window.location.search);
export const SUPPORT_EMAIL = 'bluewavedigitalgroup@gmail.com';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61596624105440';

export const PRICE_NOTE =
  'Precio en USD. Se cobra en tu moneda local al tipo de cambio del día; según tu país pueden sumarse impuestos (ej. IVA).';

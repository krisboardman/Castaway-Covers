// Per-yard cover pricing by furniture type. This is the price the website
// shows and puts in the cart; Shopify variant prices are NOT used for covers.
// $75/yd for every type (Kristen, Jan 2027).
export const PRICE_PER_YARD = {
  table: 75,
  ottoman: 75,
  chair: 75,
  chaise: 75,
  sofa: 75,
  tableSet: 75,
} as const;

// No cover is quoted below this. Applied quietly: the site shows no note about it.
export const COVER_MINIMUM = 225;

/** Price of one cover, before add-ons. */
export function coverPriceFor(yards: number, productType: string, coverType?: 'table' | 'set' | 'grill'): number {
  return yards > 0 ? Math.max(COVER_MINIMUM, yards * pricePerYard(productType, coverType)) : 0;
}

// Each rate covers measuring, design and install for one piece, so
// matching pieces in one order are discounted on the final invoice.
export const MULTI_PIECE_NOTE =
  'Prices are per cover. Ordering several of the same piece, like four matching chairs? You\'ll get a discount, because we design them once and measure and install them in the same visit. Your final invoice will reflect it.';

// Orders below this are billed at the minimum. 0 means no minimum, and the
// cart then shows nothing about one.
export const ORDER_MINIMUM = 0;

// Shown to visitors before they measure anything.
export const PRICE_GUIDE =
  'Small covers start around $225. Sectionals and full sets usually run $800 to $1,800.';

export function pricePerYard(productType: string, coverType?: 'table' | 'set' | 'grill'): number {
  switch (productType) {
    case 'chairs-recliners': return PRICE_PER_YARD.chair;
    case 'sofas-loveseats': return PRICE_PER_YARD.sofa;
    case 'chaise-lounge':
    case 'chaise-lounges': return PRICE_PER_YARD.chaise;
    case 'ottomans': return PRICE_PER_YARD.ottoman;
    case 'table-sets': return PRICE_PER_YARD.tableSet;
    case 'tables':
      if (coverType === 'set') return PRICE_PER_YARD.tableSet;
      return PRICE_PER_YARD.table;
    default: return PRICE_PER_YARD.chair;
  }
}

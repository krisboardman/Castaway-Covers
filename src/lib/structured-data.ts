import { SHOW_SOCIAL_LINKS } from '@/config/site';
import { SERVICE_AREA_TOWNS, LOCAL_FAQS } from '@/config/service-area';
import { ALL_GALLERY_PHOTOS } from '@/config/gallery';

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Castaway Covers",
    "url": "https://castawaycovers.com",
    "logo": "https://castawaycovers.com/images/logos/castaway-logo.png",
    "image": "https://castawaycovers.com/images-optimized/castaway-covers-custom-outdoor-furniture-covers-og.jpg",
    "description": "Custom-fit marine-grade vinyl covers for outdoor furniture, designed, made and installed by a local business in Rumson, NJ. Serving homeowners throughout Monmouth County, NJ.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Rumson",
      "addressRegion": "NJ",
      "postalCode": "07760",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.3726,
      "longitude": -73.9990
    },
    // Local service area: Monmouth County plus each of its municipalities.
    "areaServed": [
      {
        "@type": "AdministrativeArea",
        "name": "Monmouth County, New Jersey"
      },
      ...SERVICE_AREA_TOWNS.map((town) => ({
        "@type": "AdministrativeArea",
        "name": `${town}, NJ`,
        "containedInPlace": {
          "@type": "AdministrativeArea",
          "name": "Monmouth County, New Jersey"
        }
      }))
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "support@castawaycovers.com",
      "telephone": "+1-732-639-0162",
      "contactType": "customer service"
    },
    "priceRange": "$$",
    ...(SHOW_SOCIAL_LINKS ? { "sameAs": [
      "https://www.instagram.com/castaway_covers/",
      "https://www.facebook.com/CastawayCovers"
    ] } : {}),
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "17:00"
    }
  };
}

// Date the current price list took effect. Update this when prices change.
const PRICE_VALID_FROM = "2025-06-01";

// Custom-made covers are non-returnable and non-refundable per /returns. Defect and
// shipping-damage claims are handled as warranty replacements, store credit, or repair,
// which is a warranty remedy rather than a return, so the policy category stays
// MerchantReturnNotPermitted.
const RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  "applicableCountry": "US",
  "returnPolicyCategory": "https://schema.org/MerchantReturnNotPermitted",
  "merchantReturnLink": "https://castawaycovers.com/returns"
};

export function getProductSchema(product: {
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "image": product.image,
    "brand": {
      "@type": "Brand",
      "name": "Castaway Covers"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "USD",
      "price": product.price,
      "validFrom": PRICE_VALID_FROM,
      "availability": "https://schema.org/InStock",
      "hasMerchantReturnPolicy": RETURN_POLICY,
      // shippingDetails is deliberately omitted: Google requires a concrete shippingRate,
      // and shipping is quoted per order on the Stripe invoice rather than being a fixed
      // rate. Search Console will keep reporting it as a non-critical missing field.
      "seller": {
        "@type": "Organization",
        "name": "Castaway Covers"
      }
    },
    "category": product.category,
    "material": "Marine-grade vinyl with polyester backing"
  };
}

// Pre-built product schemas for each product type
const productData: { [key: string]: { name: string; description: string; image: string; category: string; price: string } } = {
  'chairs-recliners': {
    name: 'Custom Chair & Recliner Covers',
    description: 'Premium custom-fit covers for outdoor chairs and recliners. Marine-grade vinyl, waterproof, UV-resistant with reinforced grommets and bungee cord system.',
    image: 'https://castawaycovers.com/images/Chairs-Recliners/castaway-covers-gray-vinyl-chair-cover-bungee-straps.jpg',
    category: 'Outdoor Furniture Covers',
    price: '90',
  },
  'sofas-loveseats': {
    name: 'Custom Sofa & Sectional Covers',
    description: 'Premium custom-fit covers for outdoor sofas and sectionals. Marine-grade vinyl with optional magnetic closures for easy daily use. Waterproof and UV-resistant.',
    image: 'https://castawaycovers.com/images/Sofas-Loveseats/castaway-covers-tan-vinyl-sofa-cover-patio-pavers.jpg',
    category: 'Outdoor Furniture Covers',
    price: '135',
  },
  'chaise-lounges': {
    name: 'Custom Chaise Lounge Covers',
    description: 'Premium custom-fit covers for pool and patio chaise lounges. Marine-grade vinyl, waterproof, UV-resistant with snap closures for a tailored fit.',
    image: 'https://castawaycovers.com/images/ChaiseLounges/castaway-covers-blue-vinyl-chaise-lounge-cover.jpg',
    category: 'Outdoor Furniture Covers',
    price: '90',
  },
  'chaise-lounge': {
    name: 'Custom Chaise Lounge Covers',
    description: 'Premium custom-fit covers for pool and patio chaise lounges. Marine-grade vinyl, waterproof, UV-resistant with snap closures for a tailored fit.',
    image: 'https://castawaycovers.com/images/ChaiseLounges/castaway-covers-blue-vinyl-chaise-lounge-cover.jpg',
    category: 'Outdoor Furniture Covers',
    price: '90',
  },
  'tables': {
    name: 'Custom Table Covers',
    description: 'Premium custom-fit covers for outdoor dining and coffee tables. Marine-grade vinyl, waterproof, UV-resistant with reinforced grommets.',
    image: 'https://castawaycovers.com/images/Tables/castaway-covers-tan-vinyl-table-cover-scalloped-edge-patio.jpg',
    category: 'Outdoor Furniture Covers',
    price: '90',
  },
  'table-sets': {
    name: 'Custom Table Set Covers',
    description: 'Premium custom-fit covers for complete outdoor dining sets with chairs or benches. Marine-grade vinyl with optional split cover design for easy access.',
    image: 'https://castawaycovers.com/images/Tablesets/castaway-covers-tan-vinyl-table-set-cover-winter-snow.jpg',
    category: 'Outdoor Furniture Covers',
    price: '135',
  },
  'ottomans': {
    name: 'Custom Ottoman Covers',
    description: 'Premium custom-fit covers for outdoor ottomans and footrests. Marine-grade vinyl, waterproof, UV-resistant with reinforced grommets.',
    image: 'https://castawaycovers.com/images/Ottomans/castaway-covers-gray-vinyl-ottoman-cover-stone-patio.jpg',
    category: 'Outdoor Furniture Covers',
    price: '90',
  },
};

export function getProductSchemaForType(productType: string) {
  const product = productData[productType];
  if (!product) return null;
  return getProductSchema(product);
}

export function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      ...LOCAL_FAQS.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      })),
      {
        "@type": "Question",
        "name": "How do I know what size cover to order?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Measure at the widest points. Add 1 inch to each measurement for easier installation. Use our measurement calculator on each product page for specific guidance."
        }
      },
      {
        "@type": "Question",
        "name": "What material are the covers made from?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Main body: Marine-grade vinyl with polyester backing. This premium material is 100% waterproof, UV resistant (650 hours), mildew and fungal resistant, cold crack resistant to -25°F, fire retardant (self-extinguishing), and 32 oz weight for durability."
        }
      },
      {
        "@type": "Question",
        "name": "Are the covers waterproof?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our covers are made from 100% waterproof marine-grade vinyl with sealed seams, providing excellent protection from rain, snow, and UV exposure. Because the covers drape over your furniture rather than forming a sealed enclosure, some moisture from wind-driven rain or splashing may reach the furniture underneath. For best results, use the bungee system to secure the cover snugly."
        }
      },
      {
        "@type": "Question",
        "name": "What does the warranty cover?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "All Castaway Covers come with a 2-year limited warranty covering defects in materials and workmanship including fabric defects, stitching and seam failures, and snap/handle/magnet malfunctions."
        }
      },
      {
        "@type": "Question",
        "name": "Do you make covers for curved-back furniture?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! Our covers work for both straight-backed and curved-back furniture. When measuring curved-back pieces, measure the depth from the center of the back (the furthest point) straight to the front, and measure the width side to side at the front of the chair. Contact us if you have a unique piece you'd like covered to discuss custom options."
        }
      }
    ]
  };
}


// ImageGallery markup for /gallery: one ImageObject per photo so search and AI
// engines can tie each image to its caption and to Castaway Covers.
export function getGallerySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "Castaway Covers Photo Gallery",
    "url": "https://castawaycovers.com/gallery",
    "description": "Photos of finished custom marine vinyl outdoor furniture covers made by Castaway Covers in Rumson, NJ.",
    "publisher": { "@type": "LocalBusiness", "name": "Castaway Covers", "url": "https://castawaycovers.com" },
    "image": ALL_GALLERY_PHOTOS.map((photo) => ({
      "@type": "ImageObject",
      "contentUrl": `https://castawaycovers.com${photo.src}`,
      "name": photo.caption,
      "caption": photo.alt,
      "creditText": "Castaway Covers",
      "creator": { "@type": "Organization", "name": "Castaway Covers" },
      "copyrightNotice": "Castaway Covers",
    })),
  };
}

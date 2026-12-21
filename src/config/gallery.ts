// Photos of finished Castaway Covers, used by the /gallery page, its structured
// data and the image sitemap. File names are descriptive on purpose (search and
// AI engines read them), so give any new photo a name like
// castaway-covers-<color>-vinyl-<furniture>-cover-<setting>.jpg
// and never reuse an old name for a different photo (the image cache keeps it).

export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type GallerySection = {
  id: string;
  title: string;
  photos: GalleryPhoto[];
};

export const GALLERY_SECTIONS: GallerySection[] = [
  {
    id: 'bars-and-grill-islands',
    title: 'Outdoor Bars, Grills & Grill Islands',
    photos: [
      {
        src: '/images/Tables/castaway-covers-tan-vinyl-l-shaped-bar-cover-covered-porch.jpg',
        alt: 'Tan Castaway Covers marine vinyl cover custom fit to an L-shaped outdoor bar on a covered porch',
        caption: 'L-shaped outdoor bar cover, covered porch',
      },
      {
        src: '/images/Tables/castaway-covers-tan-vinyl-l-shaped-bar-cover-side-view.jpg',
        alt: 'Tan Castaway Covers custom cover on an L-shaped outdoor bar, side view',
        caption: 'L-shaped outdoor bar cover, side view',
      },
      {
        src: '/images/Tables/castaway-covers-tan-vinyl-blackstone-grill-cover-after.jpg',
        alt: 'Tan Castaway Covers custom grill cover on a Blackstone grill on a deck',
        caption: 'Custom Blackstone grill cover',
      },
      {
        src: '/images/gallery/castaway-covers-tan-vinyl-grill-cover-deck.webp',
        alt: 'Tan Castaway Covers marine vinyl grill cover on a deck in Monmouth County, NJ',
        caption: 'Tan marine vinyl grill cover',
      },
      {
        src: '/images/hero/castaway-covers-tan-vinyl-grill-cover-deck-railing.webp',
        alt: 'Tan Castaway Covers custom grill cover on a deck beside a railing',
        caption: 'Grill cover with preset bungees',
      },
      {
        src: '/images/Tables/castaway-covers-cream-vinyl-grill-island-cover-waterfront-deck.jpg',
        alt: 'Cream Castaway Covers cover protecting a grill island on a waterfront deck',
        caption: 'Grill island cover, waterfront deck',
      },
      {
        src: '/images/hero/castaway-covers-white-vinyl-grill-island-and-dining-table-cover-deck.webp',
        alt: 'White Castaway Covers vinyl cover fitted over a grill island and dining table on a deck',
        caption: 'Grill island and dining table cover',
      },
    ],
  },
  {
    id: 'sofas-and-sectionals',
    title: 'Sofas, Loveseats & Sectionals',
    photos: [
      {
        src: '/images/Sofas-Loveseats/castaway-covers-rust-vinyl-sectional-cover-waterfront-deck.jpg',
        alt: 'Rust-colored Castaway Covers sectional cover on a waterfront deck',
        caption: 'Sectional cover, waterfront deck',
      },
      {
        src: '/images/hero/castaway-covers-cognac-vinyl-sectional-cover-deck.webp',
        alt: 'Cognac Castaway Covers marine vinyl sectional cover on a deck',
        caption: 'Cognac sectional cover',
      },
      {
        src: '/images/Sofas-Loveseats/castaway-covers-tan-vinyl-sofa-cover-patio-pavers.jpg',
        alt: 'Tan Castaway Covers marine vinyl sofa cover on a paver patio',
        caption: 'Tan sofa cover',
      },
      {
        src: '/images/Sofas-Loveseats/castaway-covers-blue-vinyl-loveseat-cover-deck-railing.jpg',
        alt: 'Blue Castaway Covers marine vinyl loveseat cover on a deck beside a railing',
        caption: 'Blue loveseat cover',
      },
      {
        src: '/images/gallery/castaway-covers-navy-blue-vinyl-sofa-and-chair-covers-pergola.webp',
        alt: 'Navy blue Castaway Covers sofa and chair covers under a pergola',
        caption: 'Sofa and chair covers under a pergola',
      },
      {
        src: '/images/Sofas-Loveseats/castaway-covers-gray-vinyl-sofa-cover-bungee-straps-deck.jpg',
        alt: 'Gray Castaway Covers sofa cover with built-in bungee storage straps on a deck',
        caption: 'Sofa cover with built-in bungee straps',
      },
    ],
  },
  {
    id: 'chairs-and-chaises',
    title: 'Chairs, Chaise Lounges & Ottomans',
    photos: [
      {
        src: '/images/gallery/castaway-covers-slate-blue-vinyl-chaise-lounge-cover-bamboo-backdrop.webp',
        alt: 'Slate blue Castaway Covers chaise lounge cover on a paver patio',
        caption: 'Chaise lounge cover',
      },
      {
        src: '/images/Chairs-Recliners/castaway-covers-charcoal-vinyl-wicker-chair-cover-pergola.jpg',
        alt: 'Charcoal Castaway Covers marine vinyl cover on a wicker chair under a pergola',
        caption: 'Wicker chair cover',
      },
      {
        src: '/images/Chairs-Recliners/castaway-covers-blue-vinyl-chair-cover-porch.jpg',
        alt: 'Blue Castaway Covers marine vinyl chair cover on a porch next to a teak side table',
        caption: 'Blue chair cover on a porch',
      },
      {
        src: '/images/gallery/castaway-covers-gray-vinyl-patio-chair-covers-umbrella-deck.webp',
        alt: 'Gray Castaway Covers patio chair covers on a deck under an umbrella',
        caption: 'Patio chair covers',
      },
      {
        src: '/images/Chairs-Recliners/castaway-covers-gray-vinyl-chair-cover-bungee-straps.jpg',
        alt: 'Gray Castaway Covers chair cover with built-in bungee storage straps on a deck',
        caption: 'Chair cover with built-in bungee storage',
      },
      {
        src: '/images/Ottomans/castaway-covers-gray-vinyl-ottoman-cover-stone-patio.jpg',
        alt: 'Gray Castaway Covers marine vinyl ottoman cover on a stone patio',
        caption: 'Ottoman cover',
      },
    ],
  },
  {
    id: 'tables-and-table-sets',
    title: 'Tables & Table Sets',
    photos: [
      {
        src: '/images/gallery/castaway-covers-blue-vinyl-table-cover-deck-railing.webp',
        alt: 'Blue Castaway Covers marine vinyl table cover on a deck beside a round side table',
        caption: 'Blue table cover',
      },
      {
        src: '/images/gallery/castaway-covers-red-vinyl-bar-table-cover-patio.webp',
        alt: 'Red Castaway Covers marine vinyl bar table cover on a patio',
        caption: 'Red bar table cover',
      },
      {
        src: '/images/Tables/castaway-covers-tan-vinyl-table-cover-scalloped-edge-patio.jpg',
        alt: 'Tan Castaway Covers table cover with a scalloped edge on a patio',
        caption: 'Table cover with a scalloped edge',
      },
      {
        src: '/images/Tables/castaway-covers-tan-vinyl-table-set-cover-lakefront-patio.jpg',
        alt: 'Tan Castaway Covers table set cover on a lakefront patio in summer',
        caption: 'Table set cover, lakefront patio',
      },
      {
        src: '/images/Tablesets/castaway-covers-tan-vinyl-table-set-cover-winter-snow.jpg',
        alt: 'Tan Castaway Covers table set cover protecting patio furniture in winter snow',
        caption: 'Table set cover in winter snow',
      },
      {
        src: '/images/Tablesets/castaway-covers-tan-vinyl-table-set-cover-bungee-straps.jpg',
        alt: 'Tan Castaway Covers table set cover with a bungee strap system',
        caption: 'Table set cover with bungees',
      },
    ],
  },
];

export const ALL_GALLERY_PHOTOS: GalleryPhoto[] = GALLERY_SECTIONS.flatMap((s) => s.photos);

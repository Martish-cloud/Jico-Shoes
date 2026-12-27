import { CategoryMeta } from '../types';

/**
 * Full footwear style taxonomy derived from the two supplied reference sheets:
 * - Men's collection (60 style references grouped into 5 families)
 * - Women's collection (50 style references grouped into 5 families)
 *
 * Easily editable when real seasonal inventory is finalized.
 */
export const MENS_CATEGORIES: CategoryMeta[] = [
  {
    id: 'formal-dress',
    label: 'Formal & Dress',
    gender: 'men',
    group: 'Formal & Dress',
    image: '/images/mens-derby-brogue.jpg',
    styles: [
      'Oxford',
      'Derby',
      'Brogue',
      'Wingtip',
      'Cap-Toe',
      'Plain-Toe',
      'Monk Strap',
      'Business Shoe',
      'Dress Shoe',
    ],
    description:
      'Sharp silhouettes guided by classic Goodyear-inspired formal dress constructions.',
  },
  {
    id: 'loafers-slipons',
    label: 'Loafers & Moccasins',
    gender: 'men',
    group: 'Loafers & Moccasins',
    image: '/images/mens-loafer.jpg',
    styles: [
      'Formal Loafer',
      'Penny Loafer',
      'Tassel Loafer',
      'Driving Loafer',
      'Casual Loafer',
      'Moccasin',
      'Leather Loafer',
      'Suede Loafer',
      'Bit & Horsebit Loafer',
      'Boat Shoe',
      'Kiltie & Mule Loafer',
    ],
    description:
      'Effortless slip-on poise ranging from boardroom penny loafers to relaxed weekend drivers.',
  },
  {
    id: 'boots-outdoor',
    label: 'Boots & Outdoor',
    gender: 'men',
    group: 'Boots & Outdoor',
    image: '/images/mens-suede-chukka.jpg',
    styles: [
      'Chukka Boot',
      'Desert Boot',
      'Chelsea Boot',
      'Jodhpur Boot',
      'Lace-Up Boot',
      'Brogue Boot',
      'Work Boot',
      'Hiking Boot',
      'Trekking Shoe',
      'Trail & Outdoor Shoe',
    ],
    description:
      'Architectural suede and full-grain leather boots built for city streets and rugged terrain.',
  },
  {
    id: 'sneakers-athletic',
    label: 'Sneakers & Athletic',
    gender: 'men',
    group: 'Sneakers & Athletic',
    image: '/images/mens-sneaker-white.jpg',
    styles: [
      'Running Shoe',
      'Training Shoe',
      'Gym Shoe',
      'Sports Shoe',
      'Casual Sneaker',
      'Street Sneaker',
      'Retro Sneaker',
      'Chunky Sneaker',
      'Skate Shoe',
      'Canvas Shoe',
      'Plimsoll',
      'Knit & Sock Sneaker',
      'Slip-On Sneaker',
    ],
    description:
      'Clean low-top essentials, retro court profiles, and cushioned performance silhouettes.',
  },
  {
    id: 'sandals-slides',
    label: 'Sandals & Slides',
    gender: 'men',
    group: 'Sandals & Slides',
    image: '/images/mens-leather-sandal.jpg',
    styles: [
      'Leather Sandal',
      'Comfort Sandal',
      'Sport Sandal',
      'Slide Sandal',
      'Beach Sandal',
    ],
    description:
      'Warm-weather straps and contoured footbeds designed for effortless off-duty wear.',
  },
];

export const WOMENS_CATEGORIES: CategoryMeta[] = [
  {
    id: 'heels-pumps',
    label: 'Heels & Pumps',
    gender: 'women',
    group: 'Heels & Pumps',
    image: '/images/womens-pump-crimson.jpg',
    styles: [
      'High Heels',
      'Classic Pumps',
      'Stilettos',
      'Evening Metallic Pumps',
      'Pointed-Toe Heels',
    ],
    description:
      'Sculptural silhouettes from glossy patent stilettos to evening-ready pointed pumps.',
  },
  {
    id: 'heeled-sandals',
    label: 'Strappy & Block Heels',
    gender: 'women',
    group: 'Strappy & Block Heels',
    image: '/images/womens-block-sandal.jpg',
    styles: [
      'Strappy Sandals',
      'Heeled Sandals',
      'Block Heels',
      'Platform Heels',
      'Ankle-Strap Sandals',
    ],
    description:
      'Balanced architectural heels and refined ankle straps tailored for day-to-night poise.',
  },
  {
    id: 'wedges-espadrilles',
    label: 'Wedges & Espadrilles',
    gender: 'women',
    group: 'Wedges & Espadrilles',
    image: '/images/womens-block-sandal.jpg',
    styles: [
      'Wedge Sandals',
      'Espadrilles',
      'Embroidered Wedges',
      'Casual Sandals',
      'Comfort Sandals',
    ],
    description:
      'Braided jute textures, floral touches, and elevated resort comfort.',
  },
  {
    id: 'womens-sneakers',
    label: 'Sneakers & Lifestyle',
    gender: 'women',
    group: 'Sneakers & Lifestyle',
    image: '/images/mens-sneaker-white.jpg',
    styles: [
      "Women's Sneakers",
      'Lifestyle Sneakers',
      'Chunky Pastel Trainers',
      'Slip-On Knit Sneakers',
    ],
    description:
      'Featherlight knit slip-ons and layered court sneakers in crisp ivory and soft pastel tones.',
  },
  {
    id: 'flats-loafers',
    label: 'Flats & Loafers',
    gender: 'women',
    group: 'Flats & Loafers',
    image: '/images/hero-stiletto.jpg',
    styles: [
      'Ballet Flats',
      'Embellished Flats',
      "Women's Loafers",
      'Hardware Loafers',
      'Fashion Footwear',
    ],
    description:
      'Supple bow ballet flats, artisan-beaded styles, and gold-hardware leather loafers.',
  },
];

export const ALL_CATEGORIES: CategoryMeta[] = [
  ...MENS_CATEGORIES,
  ...WOMENS_CATEGORIES,
];

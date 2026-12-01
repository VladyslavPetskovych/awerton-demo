import en from './en'
import uk from './uk'

/*
 * Portfolio cases shared across languages. All of them are listed on /cases and each one has
 * its own page at /portfolio/<slug>. Pictures and layout data live here; the words for each
 * slug live in ./en.js and ./uk.js (same shape).
 *
 * Every case has:
 *   cover / coverPosition  card photo on /cases (CSS object-position, default centre)
 *   types                  /cases filters it appears under (see caseTypes)
 *   from / to              years under AWERTON management (no `to` = still managed)
 *   hero / heroPosition    full-screen photo at the top of its page
 * Optional — the page leaves out the matching section when one is missing:
 *   logo, intro (two photos), approach (photo band), gallery, videos,
 *   heroVideo ({ src, poster }: a silent clip played in place of the hero photo).
 * `card`, `logoWidth` and `tint` are only needed by the featured cases on the home page.
 *
 * Photo keys are short names of files in /public/images, e.g. 'aristo-jacuzzi' →
 * /images/guide-aristo-jacuzzi.webp. Galleries hold a multiple of three photos so the
 * desktop grid (one large tile + singles, three columns) always ends on a full row.
 */

const img = (key) => `/images/guide-${key}.webp`

// Vertical clips from each property's Instagram (sound removed, max 20 s):
// /videos/<prefix>-<name>.mp4 with a /images/<prefix>-<name>-poster.webp still.
// Their captions are text.videos.labels, in the same order.
const clips = (prefix, names) =>
  names.map((name) => ({
    src: `/videos/${prefix}-${name}.mp4`,
    poster: `/images/${prefix}-${name}-poster.webp`,
  }))

// /cases filter order follows the design: all · hotels · apartments · residences · restaurants.
export const caseTypes = ['all', 'hotels', 'apartments', 'residences', 'restaurants']

// Cases in the order the design lists them on /cases.
export const properties = [
  {
    slug: 'aristo',
    key: 'aristo', // key into t.portfolio.categories
    name: 'Aristo Boutique Hotel',
    cover: '/images/portfolio-aristo.webp',
    types: ['hotels'],
    from: 2023,
    card: '/images/portfolio-aristo.webp',
    logo: '/images/logo-aristo.webp',
    logoWidth: 'w-[184px]',
    tint: 'bg-[#373127]/30',
    hero: '/images/portfolio-aristo.webp',
    intro: [img('aristo-bedside'), img('aristo-tea-tray')],
    approach: img('aristo-jacuzzi'),
    gallery: [
      '/images/portfolio-aristo.webp',
      img('aristo-suite-bed'),
      img('aristo-jacuzzi'),
      img('aristo-breakfast'),
      img('aristo-bedside'),
      img('aristo-amenities'),
      img('aristo-bathroom-top'),
      img('aristo-tea-tray'),
      img('aristo-luggage'),
    ],
    videos: clips('aristo', ['suite', 'arrival', 'ritual', 'dinner', 'jacuzzi', 'courtyard', 'evening']),
  },
  {
    slug: 'royal-apart',
    key: 'royalApart',
    name: 'Royal Apart',
    cover: img('royal-four-poster'),
    types: ['apartments', 'residences'],
    from: 2012,
    card: '/images/portfolio-royal-apart.webp',
    logo: '/images/logo-royal-apart.webp',
    logoWidth: 'w-[201px]',
    tint: 'bg-[#363128]/20',
    hero: img('royal-four-poster'),
    intro: [img('royal-dining-green'), img('royal-petal-bath')],
    approach: img('royal-morning-coffee'),
    gallery: [
      img('royal-family-living'),
      img('royal-four-poster'),
      img('royal-fireplace'),
      img('royal-mustard-sofa'),
      img('royal-dining-green'),
      img('royal-bed-pillows'),
      img('royal-spa-bath'),
      img('royal-flowers-living'),
      img('royal-light-bedroom'),
      img('royal-marble-bath'),
      img('royal-open-living'),
      img('royal-bed-roses'),
      img('royal-petal-bath'),
      img('royal-wood-kitchen'),
      img('royal-neutral-living'),
      img('royal-bath-window'),
      img('royal-dark-bathroom'),
      img('royal-balcony'),
    ],
    videos: clips('royal', ['burgundy', 'details', 'lviv', 'day', 'bath', 'tour', 'city', 'stay']),
  },
  {
    slug: 'aristo-restaurant',
    key: 'aristoRestaurant',
    name: 'Aristo Restaurant',
    // Card: a still of the courtyard from the restaurant's Instagram (the hero plays a clip).
    cover: img('aristo-restaurant-courtyard'),
    types: ['restaurants'],
    from: 2025,
    hero: img('aristo-restaurant-courtyard'),
    // Candlelit dinner clip from the restaurant's Instagram, played behind the hero text.
    heroVideo: {
      src: '/videos/aristo-restaurant-hero.mp4',
      poster: '/images/aristo-restaurant-hero-poster.webp',
    },
    videos: clips('aristo-restaurant', ['interior', 'courtyard', 'terrace', 'burgers', 'kitchen', 'lunch']),
  },
  {
    slug: 'austrian-aparthotel',
    key: 'austrianAparthotel',
    name: 'Austrian Aparthotel',
    // Photos: the property's own 2025 shoot from austrianaparthotel.com (no videos are published there).
    cover: img('austrian-terrace-sofa'),
    types: ['hotels', 'apartments'],
    from: 2019,
    to: 2025,
    hero: img('austrian-attic-suite'),
    intro: [img('austrian-terrace-living'), img('austrian-window-view')],
    approach: img('austrian-orange-living'),
    gallery: [
      img('austrian-peacock-suite'),
      img('austrian-arched-window'),
      img('austrian-yellow-bedroom'),
      img('austrian-terrace-dining'),
      img('austrian-desk-lamp'),
      img('austrian-glass-bedroom'),
      img('austrian-suite-kitchen'),
      img('austrian-blue-bedroom'),
      img('austrian-green-bedroom'),
      img('austrian-balcony-living'),
      img('austrian-amenities'),
      img('austrian-city-kitchen'),
    ],
  },
  {
    slug: 'prime-rest',
    key: 'primeRest',
    name: 'Prime Rest',
    cover: '/images/portfolio-prime-rest.webp',
    types: ['apartments', 'residences'],
    from: 2025,
    card: '/images/portfolio-prime-rest.webp',
    logo: '/images/logo-prime-rest.webp',
    logoWidth: 'w-[174px]',
    tint: 'bg-[#363128]/20',
    hero: img('prime-courtyard'),
    intro: [img('prime-studio'), img('prime-kitchen')],
    approach: '/images/portfolio-prime-rest.webp',
    gallery: [
      img('prime-studio'),
      '/images/portfolio-prime-rest.webp',
      img('prime-living'),
      img('prime-dining'),
      img('prime-kitchen'),
      img('prime-bathroom'),
    ],
    videos: clips('prime', ['apartment', 'interiors', 'morning', 'coffee', 'breakfast', 'home', 'rest']),
  },
  {
    slug: 'felis',
    key: 'felis',
    name: 'Felis',
    // Dishes banner from the restaurant's booking site (felis.choiceqr.com); interior and food
    // photos from its findme.in.ua listing (2023, ~800 px, so no full-width photo band);
    // clips from its Instagram (2025).
    cover: img('felis-bar'),
    coverPosition: '50% 55%',
    types: ['restaurants'],
    from: 2020,
    to: 2025,
    hero: img('felis-dishes'),
    intro: [img('felis-bar'), img('felis-dessert')],
    gallery: [
      img('felis-terrace-salad'),
      img('felis-bar'),
      img('felis-salmon'),
      img('felis-glassware'),
      img('felis-dessert'),
      img('felis-wine-wall'),
    ],
    videos: clips('felis', ['kitchen', 'pizza', 'breakfast', 'lunch', 'delivery']),
  },
]

export const propertyHref = (slug) => `/portfolio/${slug}`

export function propertyBySlug(slug) {
  return properties.find((p) => p.slug === slug) ?? null
}

// The three properties with logo cards on the home page, in their original order.
export const featured = ['aristo', 'prime-rest', 'royal-apart'].map(propertyBySlug)

/**
 * AI-upscaled copies of a photo (Real-ESRGAN, in /images/hd at 2400 and 1200 px wide) as
 * <img> props. Pair with a `sizes` attribute so phones load the 1200 px file.
 * e.g. '/images/guide-aristo-jacuzzi.webp' → /images/hd/guide-aristo-jacuzzi(-1200).webp
 * Photos taken from the properties' own sites and Instagram (Aristo Restaurant, Austrian,
 * Felis) are not upscaled: their hd files are at most the original size.
 */
export function hd(src) {
  const name = src.replace(/^\/images\//, '').replace(/\.webp$/, '')
  return {
    src: `/images/hd/${name}.webp`,
    srcSet: `/images/hd/${name}-1200.webp 1200w, /images/hd/${name}.webp 2400w`,
  }
}

const content = { en, uk }

/** Words for one property in the given language. */
export function propertyText(lang, slug) {
  return content[lang][slug]
}

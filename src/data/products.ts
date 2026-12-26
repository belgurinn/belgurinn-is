/** Prices in ISK, the same for every print. */
export const sizes = [
  { id: 'a5', name: 'A5', dimensions: '14,8 × 21 cm', price: 5000 },
  { id: 'a4', name: 'A4', dimensions: '21 × 29,7 cm', price: 9000 },
  { id: 'a3', name: 'A3', dimensions: '29,7 × 42 cm', price: 12000 },
];

export type Product = {
  slug: string;
  title: string;
  kind: 'Ljósmynd' | 'Prentverk';
  /** File name (without extension) in src/assets/photos */
  photo: string;
};

export const products: Product[] = [
  { slug: 'akranesviti', title: 'Akranesviti', kind: 'Ljósmynd', photo: 'akranesviti' },
  { slug: 'jokullinn-logar', title: 'Jökullinn logar', kind: 'Ljósmynd', photo: 'jokullinn-logar' },
  { slug: 'grotta-prentverk', title: 'Grótta', kind: 'Prentverk', photo: 'grotta-prentverk' },
  { slug: 'gamli-viti', title: 'Gamli viti', kind: 'Ljósmynd', photo: 'gamli-viti' },
  { slug: 'grotta', title: 'Grótta', kind: 'Ljósmynd', photo: 'grotta' },
  { slug: 'gamli-viti-prentverk', title: 'Gamli viti', kind: 'Prentverk', photo: 'gamli-viti-prentverk' },
];

/** Homepage order. The design repeats two prints to fill the eight slots. */
export const featured = [
  'akranesviti',
  'jokullinn-logar',
  'grotta-prentverk',
  'gamli-viti',
  'grotta',
  'gamli-viti-prentverk',
  'jokullinn-logar',
  'akranesviti',
].map((slug) => products.find((p) => p.slug === slug)!);

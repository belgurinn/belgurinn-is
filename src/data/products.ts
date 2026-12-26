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

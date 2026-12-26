export const formatPrice = (isk: number) =>
  `${String(isk).replace(/\B(?=(\d{3})+$)/g, '.')}\u00a0kr.`;

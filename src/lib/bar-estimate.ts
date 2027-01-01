// Rough price range for a grill island or bar, from a few outside measurements.
// The counter is treated as one to three rectangles, each covered to 3" off the
// floor. It is a starting estimate only; the real price follows measuring.
import CoverMath from '../../calculators/shared/cover-math.js';
import { COVER_MINIMUM, pricePerYard } from '@/config/pricing';

export type BarShape = 'straight' | 'l' | 'u';

export type BarMeasurements = {
  shape: BarShape;
  /** Outside edges in inches. Straight uses A, L uses A and B, U uses A (back), B and C. */
  a: number;
  b: number;
  c: number;
  depth: number;
  height: number;
  /** A grill lid, tap, faucet or post stands above the counter. */
  sticksUp: boolean;
};

/** Inches of bolt for one rectangle of fabric, cut whichever way uses less. */
function boltInches(long: number, wide: number): number {
  const seam = CoverMath.CONST.SEAM_OVERLAP / 2;
  const strips = (span: number) =>
    Math.max(1, Math.ceil((span - seam) / (CoverMath.CONST.BOLT_WIDTH - seam)));
  return Math.min(strips(wide) * long, strips(long) * wide);
}

export function barYards({ shape, a, b, c, depth, height }: BarMeasurements): number {
  const drop = height - CoverMath.CONST.FLOOR_CLEARANCE;
  const wide = depth + 2 * drop;
  // The first run drapes at both ends. Each extra leg starts at the corner and
  // drapes at its far end only.
  const legs = shape === 'l' ? [b] : shape === 'u' ? [b, c] : [];
  const inches = legs.reduce(
    (total, side) => total + boltInches(side - depth + drop, wide),
    boltInches(a + 2 * drop, wide),
  );
  return inches / 36;
}

export function barPriceRange(m: BarMeasurements): { low: number; high: number } {
  const yards = barYards(m);
  const rate = pricePerYard('tables', 'grill');
  const lowYards = yards * 0.9 + (m.sticksUp ? 1 : 0);
  const highYards = yards * 1.1 + (m.sticksUp ? 2 : 0);
  const low = Math.max(COVER_MINIMUM, Math.floor((lowYards * rate) / 50) * 50);
  const high = Math.max(low + 100, Math.ceil((highYards * rate) / 50) * 50);
  return { low, high };
}

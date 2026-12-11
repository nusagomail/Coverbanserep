/**
 * Spare tire size rules. Only two covers are made: kecil (small) and besar (large).
 * The buyer picks one on the product page; these helpers explain the rule on the site
 * (tire size code -> outer diameter -> cover size).
 */

export interface Ban {
  /** Tread width in millimetres, e.g. 195. */
  lebar: number;
  /** Sidewall height as a percentage of the width, e.g. 80. */
  profil: number;
  /** Rim diameter in inches, e.g. 15. */
  ring: number;
}

/** Size code as printed on the sidewall, e.g. "195/80 R15". */
export const kodeBan = (b: Ban): string => `${b.lebar}/${b.profil} R${b.ring}`;

/** Outer tire diameter in millimetres: the rim plus two sidewalls. */
export const diameterBan = (b: Ban): number => Math.round(b.ring * 25.4 + (2 * b.lebar * b.profil) / 100);

/** Cover sizes: kecil (small) and besar (large). */
export const ukuranCoverList = ['kecil', 'besar'] as const;
export type UkuranCover = (typeof ukuranCoverList)[number];

/** Tires at least this many millimetres across (80 cm) take the large cover. */
export const besarDiameterMin = 800;
/** Tires on rims this size or larger (R17–R20) take the large cover. */
export const besarRingMin = 17;

/** Cover size for a tire: besar for tires 80 cm across or more, or on R17–R20 rims; kecil otherwise. */
export const ukuranCover = (b: Ban): UkuranCover =>
  b.ring >= besarRingMin || diameterBan(b) >= besarDiameterMin ? 'besar' : 'kecil';

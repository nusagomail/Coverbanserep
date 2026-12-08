/**
 * Spare tire sizes for the order form: passenger SUVs and jeeps that carry the spare on the tailgate.
 * Trucks and buses are out of scope.
 *
 * Sizes are the factory sizes of each car's standard trim, from manufacturer brochures,
 * Indonesian automotive press and tire-maker fitment guides (researched December 2026).
 * Where a model had several factory sizes, the preset is the common one (e.g. Rush/Terios
 * also came on 215/65 R16). Cars whose current generation moved the spare under the
 * body (Rush/Terios 2018+, Pajero Sport, CR-V 2007+) are listed only for the tailgate years. Owners may run other
 * sizes, so every preset can be changed in the form before ordering.
 */

export interface Ban {
  /** Tread width in millimetres, e.g. 195. */
  lebar: number;
  /** Sidewall height as a percentage of the width, e.g. 80. */
  profil: number;
  /** Rim diameter in inches, e.g. 15. */
  ring: number;
}

export interface MobilPreset extends Ban {
  mobil: string;
}

export const mobilPreset: MobilPreset[] = [
  { mobil: 'Daihatsu Taft (lama)', lebar: 235, profil: 70, ring: 15 },
  { mobil: 'Honda CR-V (1996–2001)', lebar: 205, profil: 70, ring: 15 },
  { mobil: 'Jeep Wrangler JK Rubicon (2007–2017)', lebar: 255, profil: 75, ring: 17 },
  { mobil: 'Jeep Wrangler JK Sahara (2007–2017)', lebar: 255, profil: 70, ring: 18 },
  { mobil: 'Jeep Wrangler JK Sport (2007–2017)', lebar: 225, profil: 75, ring: 16 },
  { mobil: 'Jeep Wrangler JL Rubicon (2018+)', lebar: 285, profil: 70, ring: 17 },
  { mobil: 'Jeep Wrangler JL Sahara (2018+)', lebar: 255, profil: 70, ring: 18 },
  { mobil: 'Jeep Wrangler JL Sport (2018+)', lebar: 245, profil: 75, ring: 17 },
  { mobil: 'Land Rover Defender (1990–2016)', lebar: 235, profil: 85, ring: 16 },
  { mobil: 'Land Rover Defender (2020+), R18', lebar: 255, profil: 70, ring: 18 },
  { mobil: 'Land Rover Defender (2020+), R20', lebar: 255, profil: 60, ring: 20 },
  { mobil: 'Mercedes-Benz G-Class (2018+)', lebar: 275, profil: 50, ring: 20 },
  { mobil: 'Mitsubishi Pajero generasi 2 (1991–1999)', lebar: 265, profil: 70, ring: 15 },
  { mobil: 'Suzuki Escudo / Vitara (1998–2005)', lebar: 205, profil: 75, ring: 15 },
  { mobil: 'Suzuki Grand Vitara (2006–2017)', lebar: 225, profil: 70, ring: 16 },
  { mobil: 'Suzuki Jimny 3 & 5 pintu (2018+)', lebar: 195, profil: 80, ring: 15 },
  { mobil: 'Suzuki Katana', lebar: 205, profil: 70, ring: 15 },
  { mobil: 'Toyota FJ Cruiser (2007–2016)', lebar: 265, profil: 70, ring: 17 },
  { mobil: 'Toyota Land Cruiser Prado 120 (2002–2009)', lebar: 265, profil: 65, ring: 17 },
  { mobil: 'Toyota RAV4 (2006–2012)', lebar: 225, profil: 65, ring: 17 },
  { mobil: 'Toyota Rush / Daihatsu Terios (2006–2017)', lebar: 235, profil: 60, ring: 16 },
];

const range = (from: number, to: number, step: number): number[] =>
  Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step);

export const pilihanLebar = range(175, 315, 10);
export const pilihanProfil = range(45, 85, 5);
export const pilihanRing = range(15, 20, 1);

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

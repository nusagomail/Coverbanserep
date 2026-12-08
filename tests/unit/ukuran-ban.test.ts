import { describe, it, expect } from 'vitest';
import { diameterBan, kodeBan, ukuranCover } from '../../src/data/ukuran-ban';

describe('tire sizes', () => {
  it('works out the outer diameter from the size code', () => {
    expect(diameterBan({ lebar: 195, profil: 80, ring: 15 })).toBe(693);
    expect(diameterBan({ lebar: 265, profil: 70, ring: 17 })).toBe(803);
    expect(diameterBan({ lebar: 285, profil: 70, ring: 17 })).toBe(831);
    expect(kodeBan({ lebar: 195, profil: 80, ring: 15 })).toBe('195/80 R15');
  });

  it('takes the large cover for tires 80 cm across or more, or on R17–R20 rims', () => {
    expect(ukuranCover({ lebar: 195, profil: 80, ring: 15 })).toBe('kecil'); // 693 mm
    expect(ukuranCover({ lebar: 225, profil: 70, ring: 16 })).toBe('kecil'); // 721 mm
    expect(ukuranCover({ lebar: 285, profil: 75, ring: 16 })).toBe('besar'); // 834 mm on R16
    expect(ukuranCover({ lebar: 215, profil: 55, ring: 17 })).toBe('besar'); // 668 mm on R17
    expect(ukuranCover({ lebar: 275, profil: 50, ring: 20 })).toBe('besar');
  });
});

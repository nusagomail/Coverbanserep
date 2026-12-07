import { describe, it, expect } from 'vitest';
import { diameterBan, kodeBan, mobilPreset, pilihanLebar, pilihanProfil, pilihanRing, ukuranCover } from '../../src/data/ukuran-ban';

const covers = [{ diameterMaks: 700 }, { diameterMaks: 760 }, { diameterMaks: 820 }, { diameterMaks: 900 }];

describe('tire sizes', () => {
  it('works out the outer diameter from the size code', () => {
    expect(diameterBan({ lebar: 195, profil: 80, ring: 15 })).toBe(693);
    expect(diameterBan({ lebar: 265, profil: 70, ring: 17 })).toBe(803);
    expect(diameterBan({ lebar: 285, profil: 70, ring: 17 })).toBe(831);
    expect(kodeBan({ lebar: 195, profil: 80, ring: 15 })).toBe('195/80 R15');
  });

  it('picks the smallest cover that fits', () => {
    expect(ukuranCover(covers, 693)).toBe(0);
    expect(ukuranCover(covers, 700)).toBe(0);
    expect(ukuranCover(covers, 701)).toBe(1);
    expect(ukuranCover(covers, 814)).toBe(2);
    expect(ukuranCover(covers, 831)).toBe(3);
    expect(ukuranCover(covers, 950)).toBe(-1);
  });

  it('every car preset fits a cover and can be picked in the size menus', () => {
    for (const m of mobilPreset) {
      expect(pilihanLebar, m.mobil).toContain(m.lebar);
      expect(pilihanProfil, m.mobil).toContain(m.profil);
      expect(pilihanRing, m.mobil).toContain(m.ring);
      expect(ukuranCover(covers, diameterBan(m)), m.mobil).toBeGreaterThanOrEqual(0);
    }
  });

  it('presets are sorted and unique', () => {
    const names = mobilPreset.map((m) => m.mobil);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    expect(new Set(names).size).toBe(names.length);
  });
});

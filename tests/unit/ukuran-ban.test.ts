import { describe, it, expect } from 'vitest';
import { diameterBan, kodeBan, mobilPreset, pilihanLebar, pilihanProfil, pilihanRing, ukuranCover } from '../../src/data/ukuran-ban';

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

  it('every car preset can be picked in the size menus', () => {
    for (const m of mobilPreset) {
      expect(pilihanLebar, m.mobil).toContain(m.lebar);
      expect(pilihanProfil, m.mobil).toContain(m.profil);
      expect(pilihanRing, m.mobil).toContain(m.ring);
    }
  });

  it('small cars take the small cover and big ones the large cover', () => {
    const size = (prefix: string) => ukuranCover(mobilPreset.find((m) => m.mobil.startsWith(prefix))!);
    const kecil = ['Daihatsu Taft', 'Honda CR-V', 'Jeep Wrangler JK Sport', 'Mitsubishi Pajero', 'Suzuki Jimny', 'Suzuki Katana', 'Suzuki Escudo', 'Suzuki Grand Vitara', 'Toyota Rush'];
    const besar = ['Jeep Wrangler JK Rubicon', 'Jeep Wrangler JL', 'Land Rover Defender (1990', 'Land Rover Defender (2020', 'Mercedes-Benz G-Class', 'Toyota FJ Cruiser', 'Toyota Land Cruiser Prado', 'Toyota RAV4'];
    for (const car of kecil) expect(size(car), car).toBe('kecil');
    for (const car of besar) expect(size(car), car).toBe('besar');
  });

  it('presets are sorted and unique', () => {
    const names = mobilPreset.map((m) => m.mobil);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    expect(new Set(names).size).toBe(names.length);
  });
});

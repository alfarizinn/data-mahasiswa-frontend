import { describe, it, expect } from 'vitest';
import {
  validasiMahasiswa,
  filterMahasiswa,
  formatInfoMahasiswa,
} from './mahasiswaHelper';

describe('validasiMahasiswa', () => {
  it('mengembalikan valid: true jika NIM, nama, dan jurusan sesuai aturan (happy path)', () => {
    // Arrange
    const nim = '103022400012';
    const nama = 'Rizky Pratama';
    const jurusan = 'S1 Rekayasa Perangkat Lunak';

    // Act
    const hasil = validasiMahasiswa(nim, nama, jurusan);

    // Assert
    expect(hasil.valid).toBe(true);
    expect(hasil.pesan).toBe('Data valid');
  });

  it('mengembalikan valid: false jika ada input yang kosong atau hanya spasi', () => {
    // Arrange
    const nim = '   ';
    const nama = 'Nadia Putri';
    const jurusan = '';

    // Act
    const hasil = validasiMahasiswa(nim, nama, jurusan);

    // Assert
    expect(hasil.valid).toBe(false);
  });

  it('mengembalikan valid: false jika NIM mengandung huruf atau kurang dari 8 digit', () => {
    // Arrange
    const nim = '1234ABC';
    const nama = 'Fajar Nugroho';
    const jurusan = 'S1 Sistem Informasi';

    // Act
    const hasil = validasiMahasiswa(nim, nama, jurusan);

    // Assert
    expect(hasil.valid).toBe(false);
    expect(hasil.pesan).toBe('NIM harus berupa angka 8-15 digit');
  });
});

describe('filterMahasiswa', () => {
  const dataDummy = [
    { id: 1, nim: '103022400012', nama: 'Rizky Pratama', jurusan: 'S1 Rekayasa Perangkat Lunak' },
    { id: 2, nim: '103022400045', nama: 'Nadia Putri', jurusan: 'S1 Informatika' },
  ];

  it('memfilter data berdasarkan kata kunci nama tanpa peduli huruf besar/kecil (happy path)', () => {
    // Arrange
    const kataKunci = 'nadia';

    // Act
    const hasil = filterMahasiswa(dataDummy, kataKunci);

    // Assert
    expect(hasil).toHaveLength(1);
    expect(hasil[0].nama).toBe('Nadia Putri');
  });

  it('mengembalikan semua data jika kata kunci kosong atau hanya spasi', () => {
    // Arrange
    const kataKunci = '   ';

    // Act
    const hasil = filterMahasiswa(dataDummy, kataKunci);

    // Assert
    expect(hasil).toHaveLength(2);
  });

  it('mengembalikan array kosong jika data tidak ditemukan atau input bukan array', () => {
    // Arrange
    const kataKunci = 'Zulfa';

    // Act
    const hasilTidakKetemu = filterMahasiswa(dataDummy, kataKunci);
    const hasilBukanArray = filterMahasiswa(null, kataKunci);

    // Assert
    expect(hasilTidakKetemu).toEqual([]);
    expect(hasilBukanArray).toEqual([]);
  });
});

describe('formatInfoMahasiswa', () => {
  it('memformat nama, NIM, dan jurusan dengan benar (happy path)', () => {
    // Arrange
    const mhs = { nim: '103022400012', nama: 'Rizky Pratama', jurusan: 'S1 RPL' };

    // Act
    const hasil = formatInfoMahasiswa(mhs);

    // Assert
    expect(hasil).toBe('Rizky Pratama (103022400012) - S1 RPL');
  });

  it('menampilkan "Belum ada jurusan" jika jurusan kosong', () => {
    // Arrange
    const mhs = { nim: '103022400045', nama: 'Nadia Putri', jurusan: '' };

    // Act
    const hasil = formatInfoMahasiswa(mhs);

    // Assert
    expect(hasil).toBe('Nadia Putri (103022400045) - Belum ada jurusan');
  });

  it('menampilkan pesan error jika data mahasiswa null atau tidak lengkap', () => {
    // Arrange
    const mhsKosong = null;

    // Act
    const hasil = formatInfoMahasiswa(mhsKosong);

    // Assert
    expect(hasil).toBe('Data mahasiswa tidak lengkap');
  });
});
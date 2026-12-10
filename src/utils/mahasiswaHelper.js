export function validasiMahasiswa(nim, nama, jurusan) {
  if (!nim || !nama || !jurusan) {
    return { valid: false, pesan: 'Semua kolom wajib diisi' };
  }

  const nimBersih = String(nim).trim();
  const namaBersih = String(nama).trim();
  const jurusanBersih = String(jurusan).trim();

  if (!nimBersih || !namaBersih || !jurusanBersih) {
    return { valid: false, pesan: 'Input tidak boleh hanya spasi' };
  }

  if (!/^\d{8,15}$/.test(nimBersih)) {
    return { valid: false, pesan: 'NIM harus berupa angka 8-15 digit' };
  }

  return { valid: true, pesan: 'Data valid' };
}

export function filterMahasiswa(daftar, kataKunci) {
  if (!Array.isArray(daftar)) return [];
  if (!kataKunci || !String(kataKunci).trim()) return daftar;

  const query = String(kataKunci).trim().toLowerCase();

  return daftar.filter(
    (mhs) =>
      mhs.nama.toLowerCase().includes(query) ||
      mhs.nim.toLowerCase().includes(query) ||
      mhs.jurusan.toLowerCase().includes(query)
  );
}

export function formatInfoMahasiswa(mhs) {
  if (!mhs || !mhs.nama || !mhs.nim) {
    return 'Data mahasiswa tidak lengkap';
  }

  const jurusan = mhs.jurusan ? mhs.jurusan.trim() : 'Belum ada jurusan';
  return `${mhs.nama.trim()} (${mhs.nim.trim()}) - ${jurusan}`;
}
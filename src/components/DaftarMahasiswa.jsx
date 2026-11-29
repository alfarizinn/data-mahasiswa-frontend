import KartuMahasiswa from './KartuMahasiswa';

function DaftarMahasiswa({ daftarMahasiswa }) {
  if (daftarMahasiswa.length === 0) {
    return <p className="kosong">Belum ada data Mahasiswa</p>;
  }

  return (
    <div className="daftar-mahasiswa">
      {daftarMahasiswa.map((mhs) => (
        <KartuMahasiswa
          key={mhs.id}
          nim={mhs.nim}
          nama={mhs.nama}
          jurusan={mhs.jurusan}
        />
      ))}
    </div>
  );
}

export default DaftarMahasiswa;
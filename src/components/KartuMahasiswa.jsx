import { memo } from 'react';

function KartuMahasiswa({ nim, nama, jurusan }) {
  return (
    <div className="kartu-mahasiswa">
      <h4>{nama}</h4>
      <p>NIM: {nim}</p>
      <p>Jurusan: {jurusan}</p>
    </div>
  );
}

export default memo(KartuMahasiswa);
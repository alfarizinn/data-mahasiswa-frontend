import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import RingkasanData from './components/RingkasanData';
import FormMahasiswa from './components/FormMahasiswa';
import DaftarMahasiswa from './components/DaftarMahasiswa';

function App() {
  const [daftarMahasiswa, setDaftarMahasiswa] = useState([
    {
      id: 1,
      nim: '103022400012',
      nama: 'Rizky Pratama',
      jurusan: 'S1 Rekayasa Perangkat Lunak',
    },
    {
      id: 2,
      nim: '103022400045',
      nama: 'Nadia Putri',
      jurusan: 'S1 Informatika',
    },
    {
      id: 3,
      nim: '103022400089',
      nama: 'Fajar Nugroho',
      jurusan: 'S1 Sistem Informasi',
    },
  ]);

  const tambahMahasiswa = (mahasiswaBaru) => {
    setDaftarMahasiswa([...daftarMahasiswa, mahasiswaBaru]);
  };

  return (
    <div className="container">
      <Header />
      <RingkasanData total={daftarMahasiswa.length} />
      <FormMahasiswa onTambah={tambahMahasiswa} />
      <DaftarMahasiswa daftarMahasiswa={daftarMahasiswa} />
    </div>
  );
}

export default App;
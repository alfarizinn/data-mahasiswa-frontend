# Data Mahasiswa Frontend

Aplikasi web manajemen data mahasiswa berbasis React dan Vite. Pengguna dapat melihat daftar mahasiswa, menambahkan data baru dengan validasi input, serta mencari data mahasiswa secara real-time.

## Kontrak Fungsi JavaScript Murni (`src/utils/mahasiswaHelper.js`)

1. **`validasiMahasiswa(nim, nama, jurusan)`**
   - **Seharusnya terjadi:** Mengembalikan `{ valid: true }` jika NIM berupa angka 8–15 digit, serta nama dan jurusan terisi dengan benar.
   - **Tidak seharusnya terjadi:** Meloloskan input yang kosong, hanya berisi spasi, atau NIM yang mengandung huruf/panjangnya di luar 8–15 digit.

2. **`filterMahasiswa(daftar, kataKunci)`**
   - **Seharusnya terjadi:** Mengembalikan daftar mahasiswa yang nama, NIM, atau jurusannya cocok dengan kata kunci (tidak membedakan huruf besar/kecil), atau mengembalikan seluruh data jika kata kunci kosong.
   - **Tidak seharusnya terjadi:** Error saat menerima input `daftar` yang bukan array, atau mengubah isi array asli.

3. **`formatInfoMahasiswa(mhs)`**
   - **Seharusnya terjadi:** Mengembalikan string format `Nama (NIM) - Jurusan`, atau menampilkan `"Belum ada jurusan"` jika bagian jurusan kosong.
   - **Tidak seharusnya terjadi:** Crash saat objek `mhs` bernilai `null` atau tidak memiliki `nama` dan `nim`.

## Optimisasi Performa yang Diterapkan

1. **Debouncing pada Input Pencarian (`useEffect` + `setTimeout` 300ms):** Menunda proses filter selama 300 milidetik setelah pengguna berhenti mengetik, sehingga aplikasi tidak menyaring ulang data di setiap ketikan huruf.
2. **Mencegah Render Ulang Berlebihan (`useMemo`, `useCallback`, dan `React.memo`):** Menyimpan hasil filter agar tidak dihitung ulang jika daftar maupun kata kunci tidak berubah, serta mencegah komponen `KartuMahasiswa` dirender ulang ketika pengguna mengetik di kolom form atau pencarian.

## Perbandingan Audit Performa (Lighthouse)

- **Sebelum Optimisasi:** Skor Performance **56**
  - Rekomendasi teratas: *Minify JavaScript*, *Reduce unused JavaScript*, dan *Avoid enormous network payloads*.
- **Sesudah Optimisasi:** Skor Performance **56**
- **Penjelasan Dampak:** Penerapan *debouncing* dan memoization (`useMemo`, `useCallback`, `React.memo`) memangkas pekerjaan CPU saat pengguna mengetik di kolom input dan pencarian karena komponen kartu tidak ikut dirender ulang terus-menerus. Catatan: pada mode development Vite (`localhost:5173`), Lighthouse masih mendeteksi ukuran bundle JS yang belum diminify karena proses bundling produksi baru berjalan saat `npm run build`.

## Screenshot Dokumentasi

### Hasil Unit Test (Vitest)
![Hasil Unit Test](docs/screenshots/SS)

### Audit Performa Sebelum Optimisasi
![Lighthouse Sebelum](docs/screenshots/SS)

### Audit Performa Sesudah Optimisasi
![Lighthouse Sesudah](docs/screenshots/SS)

### Tampilan Mobile
![Tampilan Mobile](docs/screenshots/SS)

### Tampilan Desktop
![Tampilan Desktop](docs/screenshots/SS)
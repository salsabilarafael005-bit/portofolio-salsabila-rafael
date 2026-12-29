# Website Portofolio Pribadi

Website statis (HTML, CSS, JS) dengan palet vanilla cream, buttercream, powder blue, dan walnut brown. Tidak perlu install apa-apa.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Beranda / pembukaan tentang diri lu |
| `skill.html` | Skill, tools, dan timeline |
| `hobi.html` | Hobi dan minat |
| `kontak.html` | Info kontak dan form pesan |
| `style.css` | Semua styling + palet warna (lihat bagian `:root`) |
| `script.js` | Menu mobile, skill bar, tahun footer |

## Cara edit

1. Buka semua file `.html` di VS Code (atau editor apa aja).
2. Cari teks `Nama Kamu`, `emailkamu@example.com`, `usernamekamu` lalu ganti dengan data lu.
3. Ganti isi kartu dan paragraf sesuai cerita lu.
4. Foto: taruh di folder `foto/`, daftar nama filenya ada di `foto/BACA-INI.txt`.
5. Skill bar: ubah angka `data-level="90"` (0-100) dan teks persentasenya.
6. Warna: ubah variabel di bagian atas `style.css`.

Cek hasilnya dengan klik dua kali `index.html` di komputer lu.

## Publish gratis lewat GitHub Pages

1. Login ke [github.com](https://github.com), klik **New repository**.
2. Nama repo: `usernamekamu.github.io` (ganti dengan username GitHub lu persis). Set **Public**.
3. Upload semua file dan folder `foto` di sini ke repo (tombol **Add file > Upload files**), lalu **Commit changes**.
4. Buka **Settings > Pages**. Pada **Branch**, pilih `main` dan folder `/ (root)`, klik **Save**.
5. Tunggu 1-2 menit. Website lu live di `https://usernamekamu.github.io`.

Kalau nama repo bukan `usernamekamu.github.io`, alamatnya jadi `https://usernamekamu.github.io/nama-repo`.

## Form kontak (opsional)

GitHub Pages cuma hosting statis, jadi form butuh layanan luar. Cara gratis:
daftar di [formspree.io](https://formspree.io), buat form baru, lalu ganti `GANTI_DENGAN_ID_KAMU`
di `kontak.html` dengan form ID lu. Kalau gak mau, hapus aja bagian form dan pakai info kontak di sebelahnya.

## Domain sendiri (opsional)

Di **Settings > Pages > Custom domain** lu bisa pasang domain sendiri kalau udah beli.

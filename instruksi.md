# Aplikasi Web Inventory / Product Management (Mini ERP)

Deskripsi Umum
Buat sebuah aplikasi web Inventory / Product Management (Mini ERP sederhana) untuk mengelola data produk, kategori, stok, dan user.
Aplikasi ini digunakan oleh user dengan role berbeda (Admin dan Staff) untuk mengelola inventory secara terkontrol dan terstruktur.

Aplikasi harus merepresentasikan alur penggunaan yang realistis seperti aplikasi dunia kerja serta menerapkan arsitektur frontend yang rapi, responsive, modular, dan reusable serta design yang semenarik mungkin.

# Teknologi dan Konsep

- Frontend menggunakan Vite dan React
- Styling menggunakan Tailwind CSS
- Memiliki Dark Mode
- Sidebar dapat di expand dan collapse
- Arsitektur komponen menggunakan Atomic Design (Atoms, Molecules, Organisms, Pages, Pattern, Utils, Hooks, Api)
- Form handling menggunakan React Hook Form
- Validasi form menggunakan React Hook Form
- State management menggunakan Zustand dan React hooks
- Data menggunakan dummy data dengan simulasi API (async / promise)
- Autentikasi dan session disimpan menggunakan localStorage
- Tidak menggunakan backend (frontend only)

# Layout Aplikasi

Aplikasi menggunakan layout utama yang konsisten di seluruh halaman setelah login.

## Struktur Layout

1. Sidebar

- Berisi navigasi utama aplikasi:
  - Dashboard
  - Products
  - Categories
  - Stock In / Out
  - Users

2. Topbar

- Sebelah kiri:
  - Logo aplikasi
  - Nama aplikasi
- Sebelah kanan:
  - Informasi user (nama dan role)
  - Dropdown user action: - Profile (opsional) masuk ke detail profil user dan dapat mengedit profil user jika selesai di edit tampilkan popup berhasil - Logout Jika di Klik maka akan menghapus data user dari localStorage dan mengarahkan ke halaman login
    Layout hanya dapat diakses setelah user berhasil login.

3. Main Konten
   Main konten adalah area utama aplikasi yang menampilkan konten halaman.
   Main konten hanya dapat diakses setelah user berhasil login. Main konten akan menampilkan konten halaman yang sesuai dengan navigasi yang di klik.

# Fitur Autentikasi dan Role

Aplikasi memiliki fitur login untuk mengetahui siapa yang mengelola inventory.

## Role User

1. Admin
   - Mengelola produk (add, edit)
   - Mengelola kategori
   - Mengelola user
   - Melakukan stock in dan stock out
   - Melihat histori stock
   - Export data ke file Excel / CSV

2. Staff - Melihat daftar produk - Melihat kategori - Melakukan stock in dan stock out - Melihat histori stock - Tidak dapat mengelola produk, kategori, dan user - Tidak dapat melakukan export data
   Autentikasi disimulasikan menggunakan dummy user dan data login disimpan di localStorage.

# Alur Aplikasi

1.  Login
    - User mengakses aplikasi
    - Jika belum login, user diarahkan ke halaman login
    - User login menggunakan akun dummy
    - Setelah login berhasil, user diarahkan ke halaman Dashboard

Contoh tampilan: - login-mc.webp sebagai tampilan akhir - login-wireframe.png sebagai wireframe

2. Reset Password
   - User dapat melakukan reset password
   - User memasukkan email
   - User memasukkan password baru
   - User memasukkan konfirmasi password
   - Setelah reset berhasil, user diarahkan kembali ke halaman login

Contoh tampilan: - reset-password-mc.png sebagai tampilan akhir - reset-password-wireframe.png sebagai wireframe

3. Dashboard
   - Halaman ringkasan yang menampilkan seluruh data utama aplikasi.
   - Fitur Dashboard
   - Card ringkasan data:
     - Total Products
     - Total Categories
     - Total Stock (akumulasi)
     - Total Users
   - Informasi tambahan (opsional namun direkomendasikan):
     - Produk dengan stok terendah
     - Aktivitas stock in / out terbaru
     - Statistik sederhana (contoh: jumlah stock in vs stock out)

Contoh tampilan: - dashboard-mc.png sebagai tampilan akhir - dashboard-wireframe.png sebagai wireframe

4. Products
   Halaman untuk mengelola dan menampilkan data produk. # Fitur - Tabel daftar produk - Pencarian produk berdasarkan nama - Pagination untuk berpindah data - Tombol Add Product (Admin only) menggunkan form modal yang reusable dan validasi, jika berhasil atau gagal tampilkan popup. - Tombol Export (Excel / CSV) (Admin only) # Kolom Tabel - Product Name - Category - Price - Stock - Status - Action (Edit, Stock In, Stock Out) # Action - Edit (Admin only) menggunkan form modal yang reusable dan validasi, jika berhasil atau gagal tampilkan popup. - Stock In (Admin only) menggunkan form modal yang reusable dan validasi, jika berhasil atau gagal tampilkan popup. - Stock Out (Admin only) menggunkan form modal yang reusable dan validasi, jika berhasil atau gagal tampilkan popup.
   Contoh tampilan: - product-mc.png sebagai tampilan akhir - product-wireframe.png sebagai wireframe

5. Categories
   Halaman untuk mengelola kategori produk.

   # Fitur
   - Tabel daftar kategori
   - Add category (Admin only) menggunkan form modal yang reusable dan validasi, jika berhasil atau gagal tampilkan popup.
   - Edit category (Admin only) menggunkan form modal yang reusable dan validasi, jika berhasil atau gagal tampilkan popup.
   - Pencarian kategori berdasarkan nama
   - Pagination untuk berpindah data
   - Tidak memiliki fitur export
     Contoh tampilan:
   - categories-mc.png sebagai tampilan akhir
   - categories-wireframe.png sebagai wireframe

6. Stock In / Stock Out
   Halaman untuk melihat histori keluar masuk stok.

   # Fitur
   - Tabel histori stock in dan stock out
   - Informasi yang ditampilkan:
     - Tanggal
     - Product
     - Category
     - Type (Stock In / Stock Out)
     - Quantity
   - Filter data menggunakan:
     - Select category
     - Select product
     - Pagination
   - Data ditampilkan berdasarkan filter yang dipilih
     Contoh tampilan:
   - stock-in-out-mc.png sebagai tampilan akhir
   - stock-in-out-wireframe.png sebagai wireframe

7. Users
   Halaman untuk mengelola user aplikasi.
   # Fitur
   - Tabel daftar user
   - Add user (Admin only) menggunkan form modal yang reusable dan validasi, jika berhasil atau gagal tampilkan popup.
   - Edit user (Admin only) menggunkan form modal yang reusable dan validasi, jika berhasil atau gagal tampilkan popup.
   - Pencarian user berdasarkan nama
   - Pagination untuk berpindah data
     Struktur dan fitur halaman ini sama seperti halaman Products
     Contoh tampilan:
   - users-mc.png sebagai tampilan akhir
   - users-wireframe.png sebagai wireframe

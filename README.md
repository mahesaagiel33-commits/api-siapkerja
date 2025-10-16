# api-siapkerja
REST API sederhana (Node.js + Express) untuk keperluan program magang SiapKerja.

**Author:** Agil Norma

## Endpoint
- `GET /employees` → daftar karyawan
- `GET /employees/:id` → detail karyawan
- `POST /employees` → tambah karyawan
- `PUT /employees/:id` → update karyawan (optional)
- `DELETE /employees/:id` → hapus karyawan (optional)

## Cara menjalankan (lokal)
1. Pastikan Node.js terpasang.
2. Extract folder ini.
3. Buka terminal di folder project.
4. Jalankan `npm install`
5. Jalankan `npm start`
6. Buka `http://localhost:3000/employees`

## Deploy ke Render
1. Push repository ke GitHub (contoh repo: `api-siapkerja`).
2. Login ke https://render.com dan buat Web Service baru -> pilih repo.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Setelah deploy selesai, endpoint publik akan tersedia (misal: `https://your-service.onrender.com/employees`)

## Contoh request (POST)
```
POST /employees
Content-Type: application/json

{
  "name": "Budi",
  "email": "budi@example.com",
  "position": "Intern"
}
```

## Contoh respons (GET /employees)
```json
{
  "success": true,
  "message": "Daftar karyawan berhasil diambil",
  "data": [
    { "id": 1, "name": "Agil Norma", "email": "agil@example.com", "position": "Intern" },
    { "id": 2, "name": "Mahesa Agiel", "email": "mahesa@example.com", "position": "Intern" }
  ]
}
```

## Lisensi
MIT © 2025 Agil Norma

# UNDRGRND — Netlify + Supabase

## Isi sebelum deploy
1. Buka `supabase-config.js`, isi `url` dan `anonKey` dari Supabase Project Settings → API.
2. Di Supabase SQL Editor jalankan `supabase/schema.sql`.
3. Di Supabase Dashboard → Authentication → Users, buat user:
   - Email: `admin@undrgrndshoes.id`
   - Password: `55294Crew`
4. Jalankan ulang bagian `update auth.users ...` dari SQL untuk menetapkan `app_metadata.role = admin`.
5. Di Netlify → Site configuration → Environment variables, tambahkan:
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = service_role/secret key (SERVER SIDE ONLY)
6. Upload seluruh isi folder ini ke Netlify (atau deploy dari Git).

## Catatan data lama
- Aplikasi lama menyimpan data pada localStorage di browser perangkat admin.
- Saat login admin pertama kali, jika tabel `app_state` masih kosong, aplikasi mencoba mengimpor data localStorage browser tersebut.
- Login dan impor pertama kali harus dilakukan pada browser/perangkat yang masih memiliki data lama.
- Setelah tersimpan, Supabase menjadi sumber data utama dan data dapat diakses lintas perangkat.
- Jika data lama berada di beberapa perangkat/browser, satukan/migrasikan terlebih dahulu; jangan login pertama dari browser kosong.

## Keamanan
- Customer hanya memanggil `/.netlify/functions/search-invoice` dengan nomor nota exact.
- Function hanya mengembalikan satu nota yang cocok dan kolom yang diperlukan.
- RLS melarang anon membaca tabel secara langsung.
- Service role key hanya berada di environment variable Netlify; jangan masukkan ke HTML/JS.
- Pembatasan percobaan function bersifat best-effort per instance Netlify Function. Untuk perlindungan produksi yang lebih kuat, tambahkan Cloudflare Turnstile/WAF atau rate limiting terdistribusi.

## Struktur
- `index.html` — website existing yang diperbarui
- `supabase-config.js` — URL dan anon key publik
- `netlify/functions/search-invoice.js` — endpoint pencarian nota customer
- `supabase/schema.sql` — schema dan RLS
- `netlify.toml` — konfigurasi deploy Netlify

Catatan: workflow existing dipertahankan dengan menyimpan model data lengkap pada `app_state.state` (JSONB). Tabel relasional disediakan dengan akses admin-only untuk migrasi bertahap; aplikasi HTML saat ini menggunakan `app_state` sebagai sumber data kanonis agar format nota lama tidak rusak.

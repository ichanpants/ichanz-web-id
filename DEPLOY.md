# Deploy ichanz.web.id (Vercel + IDwebhost DNS)

1. `git init && git add . && git commit -m "Landing page ichanz.web.id"`, push ke GitHub.
2. Vercel -> Add New Project -> import repo. Framework: Vite (otomatis). Build `npm run build`, output `dist`.
3. Vercel -> Project -> Settings -> Domains -> tambah `ichanz.web.id` (dan `www.ichanz.web.id`). Catat record DNS yang diminta.
4. member.idwebhost.com -> Domain -> ichanz.web.id -> Kelola DNS: isi record dari Vercel (biasanya A `76.76.21.21` untuk root, CNAME `cname.vercel-dns.com` untuk www; pakai nilai yang tampil di Vercel).
5. Tunggu propagasi, cek https://ichanz.web.id.

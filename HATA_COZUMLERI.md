# 🐛 Hata Çözümleri ve Troubleshooting

## 📋 İçindekiler

1. [Backend Hataları](#backend-hataları)
2. [Frontend Hataları](#frontend-hataları)
3. [Database Hataları](#database-hataları)
4. [WebSocket Hataları](#websocket-hataları)
5. [Deployment Hataları](#deployment-hataları)
6. [Performance Sorunları](#performance-sorunları)

---

## Backend Hataları

### ❌ Hata: `Cannot find module 'express'`

**Sebep:** Node modules yüklenmemiş

**Çözüm:**
```bash
cd backend
npm install
```

---

### ❌ Hata: `Prisma Client not generated`

**Sebep:** Prisma client oluşturulmamış

**Çözüm:**
```bash
cd backend
npx prisma generate
```

---

### ❌ Hata: `Database connection failed`

**Sebep:** DATABASE_URL yanlış veya database erişilemiyor

**Çözüm:**
```bash
# .env dosyasını kontrol edin
cat backend/.env

# Neon database URL'ini doğrulayın
# Doğru format:
# DATABASE_URL=postgresql://neondb_owner:PASSWORD@HOST/neondb?sslmode=require

# Bağlantıyı test edin
cd backend
npx prisma db pull
```

---

### ❌ Hata: `Redis connection refused`

**Sebep:** Redis çalışmıyor veya URL yanlış

**Çözüm:**

**Lokal Development:**
```bash
# Docker ile Redis başlat
docker run -d -p 6379:6379 redis:alpine

# Veya Redis'i kapat (opsiyonel)
# backend/src/config/redis.ts dosyasında Redis'i disable edebilirsiniz
```

**Production:**
```bash
# Upstash Redis kullanın
# .env dosyasına ekleyin:
# REDIS_URL=rediss://default:TOKEN@HOST:6379
```

---

### ❌ Hata: `JWT secret not defined`

**Sebep:** Environment variable eksik

**Çözüm:**
```bash
# .env dosyasına ekleyin
JWT_SECRET=super-secret-key-change-this-in-production
JWT_REFRESH_SECRET=another-secret-key-change-this-too
```

---

### ❌ Hata: `Port 5000 already in use`

**Sebep:** Port zaten kullanımda

**Çözüm:**

**Windows:**
```powershell
# Portu kullanan process'i bul
netstat -ano | findstr :5000

# Process'i sonlandır (PID ile)
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
# Portu kullanan process'i bul
lsof -i :5000

# Process'i sonlandır
kill -9 <PID>
```

---

## Frontend Hataları

### ❌ Hata: `Cannot find module 'react'`

**Sebep:** Node modules yüklenmemiş

**Çözüm:**
```bash
cd frontend
npm install
```

---

### ❌ Hata: `Module not found: date-fns`

**Sebep:** date-fns paketi eksik

**Çözüm:**
```bash
cd frontend
npm install date-fns
```

---

### ❌ Hata: `Failed to compile. Syntax error`

**Sebep:** TypeScript veya JSX hatası

**Çözüm:**
```bash
# Hata mesajını okuyun
# Belirtilen dosya ve satırı kontrol edin
# Syntax hatalarını düzeltin

# TypeScript cache'i temizle
cd frontend
rm -rf node_modules/.vite
npm run dev
```

---

### ❌ Hata: `Network Error: Failed to fetch`

**Sebep:** Backend çalışmıyor veya CORS hatası

**Çözüm:**
```bash
# Backend'in çalıştığını kontrol edin
curl http://localhost:5000/health

# .env dosyasını kontrol edin
cat frontend/.env
# VITE_API_URL=http://localhost:5000 olmalı

# CORS ayarlarını kontrol edin (backend/src/server.ts)
```

---

### ❌ Hata: `Vite build failed`

**Sebep:** Build sırasında hata

**Çözüm:**
```bash
cd frontend

# Cache'i temizle
rm -rf node_modules/.vite dist

# Yeniden build
npm run build

# Hata devam ederse, verbose mode
npm run build -- --debug
```

---

## Database Hataları

### ❌ Hata: `Migration failed: table already exists`

**Sebep:** Migration daha önce çalıştırılmış

**Çözüm:**
```bash
cd backend

# Migration durumunu kontrol et
npx prisma migrate status

# Eğer migration uygulanmışsa, yeni migration oluştur
npx prisma migrate dev --name fix_migration

# Veya production'da
npx prisma migrate deploy
```

---

### ❌ Hata: `P1001: Can't reach database server`

**Sebep:** Database bağlantısı kurulamıyor

**Çözüm:**
```bash
# Neon database'in aktif olduğunu kontrol edin
# Neon Console → Project → Database

# SSL parametresini kontrol edin
# DATABASE_URL sonunda ?sslmode=require olmalı

# Connection pooling URL'ini kullanın
# ...@HOST-pooler.neon.tech/... (pooler kelimesi önemli)
```

---

### ❌ Hata: `P2002: Unique constraint failed`

**Sebep:** Benzersiz olması gereken alan duplicate

**Çözüm:**
```bash
# Hangi alan duplicate kontrol edin
# Örnek: email veya username

# Farklı değer kullanın
# Veya mevcut kaydı silin

# Prisma Studio ile kontrol edin
cd backend
npx prisma studio
```

---

### ❌ Hata: `Connection pool timeout`

**Sebep:** Çok fazla bağlantı

**Çözüm:**
```bash
# Neon connection pooling kullanın
# DATABASE_URL'de -pooler.neon.tech kullanın

# Prisma connection pool ayarları
# schema.prisma'da:
# datasource db {
#   provider = "postgresql"
#   url      = env("DATABASE_URL")
#   directUrl = env("DIRECT_URL")
# }
```

---

## WebSocket Hataları

### ❌ Hata: `WebSocket connection failed`

**Sebep:** WebSocket bağlantısı kurulamıyor

**Çözüm:**
```bash
# Backend'in çalıştığını kontrol edin
curl http://localhost:5000/health

# WebSocket URL'ini kontrol edin
# Development: ws://localhost:5000
# Production: wss://your-backend.onrender.com (SSL!)

# Browser console'da detaylı hata mesajını okuyun
```

---

### ❌ Hata: `Socket.IO handshake failed`

**Sebep:** Authentication veya CORS hatası

**Çözüm:**
```bash
# Token'ın gönderildiğini kontrol edin
# frontend/src/services/socketService.ts

# Backend CORS ayarlarını kontrol edin
# backend/src/server.ts
# Socket.IO CORS yapılandırması frontend URL'ini içermeli
```

---

### ❌ Hata: `WebSocket disconnected: transport close`

**Sebep:** Bağlantı kesiliyor

**Çözüm:**
```bash
# Ping/pong ayarlarını kontrol edin
# backend/src/server.ts
# pingTimeout ve pingInterval değerleri

# Network bağlantısını kontrol edin
# Firewall veya proxy sorunları olabilir
```

---

## Deployment Hataları

### ❌ Hata: `Build failed on Render`

**Sebep:** Build komutu başarısız

**Çözüm:**
```bash
# Render logs'u kontrol edin
# Dashboard → Service → Logs

# Lokal olarak build test edin
cd backend
npm install
npx prisma generate
npm run build

cd ../frontend
npm install
npm run build

# Hata varsa düzeltin ve push edin
git add .
git commit -m "Fix build errors"
git push origin main
```

---

### ❌ Hata: `Environment variable not found`

**Sebep:** Render'da environment variable eksik

**Çözüm:**
```bash
# Render Dashboard → Service → Environment
# Tüm gerekli değişkenleri ekleyin

# Backend için:
# - DATABASE_URL
# - DIRECT_URL
# - REDIS_URL
# - JWT_SECRET
# - JWT_REFRESH_SECRET
# - FRONTEND_URL
# - CORS_ORIGIN

# Frontend için:
# - VITE_API_URL
# - VITE_WS_URL
```

---

### ❌ Hata: `Prisma migration failed on Render`

**Sebep:** Migration deployment sırasında çalışmadı

**Çözüm:**
```bash
# Render Shell'i açın
# Dashboard → Service → Shell

# Migration'ı manuel çalıştırın
npx prisma migrate deploy

# Seed data ekleyin (opsiyonel)
npm run prisma:seed
```

---

### ❌ Hata: `Service is sleeping (Free tier)`

**Sebep:** 15 dakika inaktivite sonrası uyudu

**Çözüm:**
```bash
# Normal davranış (Free tier)
# İlk istek 30-60 saniye sürer

# Çözüm: Cron-job kullanın
# cron-job.org → Create job
# URL: https://your-backend.onrender.com/health
# Interval: Her 10 dakikada bir
```

---

## Performance Sorunları

### ⚠️ Sorun: Yavaş API yanıtları

**Sebep:** Database query'leri optimize edilmemiş

**Çözüm:**
```bash
# Prisma query'lerini optimize edin
# - select kullanın (sadece gerekli alanlar)
# - include yerine select tercih edin
# - pagination ekleyin
# - indexleri kontrol edin

# Örnek:
# const users = await prisma.user.findMany({
#   select: { id: true, username: true },
#   take: 20,
#   skip: 0
# });
```

---

### ⚠️ Sorun: Yüksek memory kullanımı

**Sebep:** Memory leak veya büyük data

**Çözüm:**
```bash
# Memory profiling yapın
# Node.js --inspect flag ile başlatın

# Büyük array'leri stream edin
# Pagination kullanın
# Cache'i temizleyin (Redis)

# Render'da memory limitini kontrol edin
# Free tier: 512 MB
```

---

### ⚠️ Sorun: WebSocket latency yüksek

**Sebep:** Network veya server yükü

**Çözüm:**
```bash
# WebSocket compression aktif edin
# Socket.IO perMessageDeflate ayarı

# Message batching kullanın
# Gereksiz event'leri azaltın
# Typing indicator throttle edin
```

---

## 🔍 Debug Araçları

### Backend Debug

```bash
# Logs
cd backend
npm run dev

# Verbose logging
NODE_ENV=development npm run dev

# Prisma Studio (Database GUI)
npx prisma studio
```

### Frontend Debug

```bash
# Browser DevTools
# F12 → Console, Network, Application

# React DevTools
# Chrome extension yükleyin

# Redux DevTools (Zustand için)
# Zustand DevTools middleware
```

### Database Debug

```bash
# Prisma Studio
cd backend
npx prisma studio

# SQL Query logging
# schema.prisma'da log ayarları

# Neon Console
# console.neon.tech → Queries
```

---

## 📞 Yardım Alma

### 1. Logs Kontrol Edin

**Lokal:**
```bash
# Backend logs
cd backend
npm run dev

# Frontend logs
cd frontend
npm run dev
```

**Production (Render):**
- Dashboard → Service → Logs
- Real-time log stream

### 2. Environment Variables Doğrulayın

```bash
# Lokal
cat backend/.env
cat frontend/.env

# Production
# Render Dashboard → Environment
```

### 3. Health Check

```bash
# Backend
curl http://localhost:5000/health

# Production
curl https://your-backend.onrender.com/health
```

### 4. Database Bağlantısı

```bash
cd backend
npx prisma db pull
```

---

## 🆘 Hala Çözülmedi mi?

1. **GitHub Issues** açın
2. **Render Support** ile iletişime geçin
3. **Neon Support** ile iletişime geçin
4. **Stack Overflow** sorun

### Issue Açarken Ekleyin:

- ✅ Hata mesajı (tam metin)
- ✅ Logs (ilgili kısımlar)
- ✅ Environment (lokal/production)
- ✅ Adımlar (hatayı reproduce etmek için)
- ✅ Beklenen davranış
- ✅ Gerçek davranış

---

**Son Güncelleme:** 2025-01-19

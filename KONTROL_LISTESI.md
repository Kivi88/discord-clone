# ✅ Deployment Öncesi Kontrol Listesi

## 🔍 Deployment Öncesi Kontroller

### 1. Veritabanı Bağlantısı ✅

```bash
# Backend klasöründe test edin
cd backend

# .env dosyasını oluşturun
cp .env.example .env

# .env dosyasını düzenleyin ve Neon URL'ini ekleyin
# DATABASE_URL=postgresql://neondb_owner:npg_AlnjPImEZa45@ep-divine-cake-adrux6t7-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require
# DIRECT_URL=postgresql://neondb_owner:npg_AlnjPImEZa45@ep-divine-cake-adrux6t7.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require

# Bağımlılıkları yükleyin
npm install

# Prisma generate
npx prisma generate

# Migration çalıştırın
npx prisma migrate deploy

# Seed data ekleyin (opsiyonel)
npm run prisma:seed
```

**Beklenen Sonuç:** ✅ Migration başarılı, tablolar oluşturuldu

---

### 2. Backend Lokal Test ✅

```bash
# Backend'i başlatın
npm run dev

# Başka bir terminal'de test edin
curl http://localhost:5000/health
```

**Beklenen Sonuç:** `{"status":"ok","timestamp":"..."}`

---

### 3. Frontend Lokal Test ✅

```bash
# Frontend klasörüne gidin
cd ../frontend

# .env dosyasını oluşturun
cp .env.example .env

# .env içeriği:
# VITE_API_URL=http://localhost:5000
# VITE_WS_URL=ws://localhost:5000

# Bağımlılıkları yükleyin
npm install

# Frontend'i başlatın
npm run dev
```

**Beklenen Sonuç:** http://localhost:3000 açılır, login sayfası görünür

---

### 4. Tam Entegrasyon Testi ✅

1. **Kayıt Ol** sayfasına gidin
2. Yeni kullanıcı oluşturun
3. Giriş yapın
4. Mesaj gönderin
5. WebSocket bağlantısını kontrol edin

**Beklenen Sonuç:** Tüm işlemler sorunsuz çalışır

---

## 🚀 Render Deployment Kontrolleri

### 1. GitHub Repository ✅

```bash
# Git durumunu kontrol edin
git status

# Tüm dosyaları ekleyin
git add .

# Commit yapın
git commit -m "Production ready: Neon PostgreSQL entegrasyonu"

# Push edin
git push origin main
```

**Kontrol Listesi:**
- ✅ `.env` dosyaları `.gitignore`'da
- ✅ `node_modules` commit edilmemiş
- ✅ Tüm kaynak kodlar push edilmiş

---

### 2. Environment Variables Hazırlığı ✅

**Backend için gerekli değişkenler:**

```env
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://neondb_owner:npg_AlnjPImEZa45@ep-divine-cake-adrux6t7-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require
DIRECT_URL=postgresql://neondb_owner:npg_AlnjPImEZa45@ep-divine-cake-adrux6t7.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require
REDIS_URL=rediss://...
JWT_SECRET=...
JWT_REFRESH_SECRET=...
FRONTEND_URL=...
CORS_ORIGIN=...
```

**Frontend için gerekli değişkenler:**

```env
VITE_API_URL=https://discord-clone-backend.onrender.com
VITE_WS_URL=wss://discord-clone-backend.onrender.com
```

---

### 3. Build Komutları Kontrolü ✅

**Backend:**
```bash
cd backend
npm install
npx prisma generate
npm run build
```

**Frontend:**
```bash
cd frontend
npm install
npm run build
```

**Beklenen Sonuç:** Her ikisi de hatasız build olmalı

---

## 🐛 Bilinen Sorunlar ve Çözümleri

### Sorun 1: TypeScript Lint Hataları

**Hata:** `Cannot find module 'date-fns'`

**Çözüm:**
```bash
cd frontend
npm install date-fns
```

---

### Sorun 2: Prisma Migration Hatası

**Hata:** `Migration failed: connection timeout`

**Çözüm:**
- Neon PostgreSQL URL'ini kontrol edin
- `sslmode=require` parametresinin olduğundan emin olun
- Neon dashboard'da database'in aktif olduğunu kontrol edin

---

### Sorun 3: WebSocket Bağlantı Hatası

**Hata:** `WebSocket connection failed`

**Çözüm:**
- Production'da `wss://` (SSL) kullanın
- CORS ayarlarını kontrol edin
- Backend'de Socket.IO CORS yapılandırmasını doğrulayın

---

### Sorun 4: Redis Bağlantı Hatası

**Hata:** `Redis connection refused`

**Çözüm:**
- Upstash Redis kullanın (ücretsiz)
- `rediss://` (SSL) protokolü kullanın
- Token ve URL'yi doğru kopyaladığınızdan emin olun

---

## 📊 Deployment Sonrası Kontroller

### 1. Backend Health Check ✅

```bash
curl https://discord-clone-backend.onrender.com/health
```

**Beklenen:** `{"status":"ok"}`

---

### 2. Frontend Erişim ✅

```
https://discord-clone-frontend.onrender.com
```

**Beklenen:** Login sayfası açılır

---

### 3. Database Migration ✅

Render Shell'de:
```bash
npx prisma migrate deploy
npm run prisma:seed
```

**Beklenen:** Tablolar oluşturuldu, demo user eklendi

---

### 4. Demo Login Testi ✅

```
Email: demo@example.com
Password: demo1234
```

**Beklenen:** Giriş başarılı, ana sayfa açılır

---

### 5. WebSocket Testi ✅

1. Giriş yapın
2. Bir kanala gidin
3. Mesaj gönderin
4. Browser console'da WebSocket bağlantısını kontrol edin

**Beklenen:** `WebSocket connected` mesajı görünür

---

## 🔐 Güvenlik Kontrolleri

### 1. Environment Variables ✅

- ✅ JWT_SECRET güçlü ve benzersiz
- ✅ JWT_REFRESH_SECRET güçlü ve benzersiz
- ✅ Database credentials güvenli
- ✅ `.env` dosyaları GitHub'da yok

---

### 2. CORS Ayarları ✅

- ✅ CORS sadece frontend URL'ine izin veriyor
- ✅ Wildcard (`*`) kullanılmıyor

---

### 3. Rate Limiting ✅

- ✅ API rate limiting aktif
- ✅ WebSocket rate limiting aktif

---

### 4. SSL/TLS ✅

- ✅ HTTPS otomatik aktif (Render)
- ✅ WSS (WebSocket SSL) kullanılıyor

---

## 📈 Performans Kontrolleri

### 1. Cold Start Süresi

**İlk istek:** 30-60 saniye (Free tier)

**Çözüm:** Cron-job ile backend'i aktif tut

---

### 2. API Response Time

**Hedef:** < 200ms

**Kontrol:**
```bash
curl -w "@-" -o /dev/null -s https://discord-clone-backend.onrender.com/health <<'EOF'
time_total: %{time_total}s\n
EOF
```

---

### 3. WebSocket Latency

**Hedef:** < 50ms

**Kontrol:** Browser DevTools → Network → WS

---

## ✅ Final Checklist

Deployment öncesi bu listeyi kontrol edin:

- [ ] Lokal testler başarılı
- [ ] GitHub'a push edildi
- [ ] Neon PostgreSQL bağlantısı çalışıyor
- [ ] Upstash Redis hazır
- [ ] Environment variables hazır
- [ ] Build komutları test edildi
- [ ] `.env` dosyaları `.gitignore`'da
- [ ] JWT secrets güçlü
- [ ] CORS ayarları doğru
- [ ] Render hesabı hazır
- [ ] Deployment rehberi okundu

---

## 🎉 Deployment Sonrası

- [ ] Backend deploy edildi
- [ ] Frontend deploy edildi
- [ ] Database migration çalıştırıldı
- [ ] Demo user eklendi
- [ ] Health check başarılı
- [ ] Login testi başarılı
- [ ] WebSocket bağlantısı çalışıyor
- [ ] Mesaj gönderme çalışıyor
- [ ] URL'ler kaydedildi
- [ ] Arkadaşlarla paylaşıldı

---

**Tebrikler! 🚀 Discord Clone projeniz canlıda!**

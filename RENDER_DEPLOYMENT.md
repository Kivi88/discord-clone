# 🚀 Render ile Kolay Deployment Rehberi

Bu rehber, Discord Clone projenizi **tamamen ücretsiz** olarak Render platformunda yayınlamanız için adım adım talimatlar içerir.

## 📋 Ön Hazırlık

### 1. Gerekli Hesaplar
- ✅ [GitHub](https://github.com) hesabı
- ✅ [Render](https://render.com) hesabı (ücretsiz)
- ✅ Neon PostgreSQL veritabanı (zaten var ✓)

### 2. Projeyi GitHub'a Yükleyin

```bash
# Git repository oluşturun
git init
git add .
git commit -m "Initial commit: Discord Clone"

# GitHub'da yeni repository oluşturun ve bağlayın
git remote add origin https://github.com/KULLANICI_ADINIZ/discord-clone.git
git branch -M main
git push -u origin main
```

---

## 🗄️ Adım 1: Redis Kurulumu (Upstash)

Render'da ücretsiz Redis yoktur, bu yüzden Upstash kullanacağız.

### Upstash Redis Oluşturma

1. **[Upstash](https://upstash.com)** hesabı oluşturun
2. **Console** → **Create Database**
3. Ayarlar:
   - **Name:** discord-redis
   - **Type:** Regional
   - **Region:** US-East-1 (Render ile aynı bölge)
   - **Eviction:** No eviction
4. **Create** butonuna tıklayın
5. **REST API** sekmesinden `UPSTASH_REDIS_REST_URL` ve `UPSTASH_REDIS_REST_TOKEN` değerlerini kopyalayın

---

## 🔧 Adım 2: Backend Deployment (Render Web Service)

### 2.1. Render Dashboard'a Gidin

1. [Render Dashboard](https://dashboard.render.com) açın
2. **New +** → **Web Service** seçin

### 2.2. Repository Bağlayın

1. **Connect GitHub** → Projenizi seçin
2. Veya **Public Git Repository** → GitHub repo URL'inizi girin

### 2.3. Web Service Ayarları

```
Name: discord-clone-backend
Region: Oregon (US West) veya Ohio (US East)
Branch: main
Root Directory: backend
Runtime: Node
Build Command: npm install && npx prisma generate && npm run build
Start Command: npm start
```

### 2.4. Environment Variables (Çevre Değişkenleri)

**Environment** sekmesinde şu değişkenleri ekleyin:

```env
NODE_ENV=production
PORT=5000

# Database (Neon PostgreSQL)
DATABASE_URL=postgresql://neondb_owner:npg_AlnjPImEZa45@ep-divine-cake-adrux6t7-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require
DIRECT_URL=postgresql://neondb_owner:npg_AlnjPImEZa45@ep-divine-cake-adrux6t7.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require

# Redis (Upstash'den aldığınız değerler)
REDIS_URL=rediss://default:YOUR_UPSTASH_TOKEN@YOUR_UPSTASH_URL:6379

# JWT Secrets (GÜVENLİ ŞİFRELER OLUŞTURUN!)
JWT_SECRET=super-secret-jwt-key-change-this-to-random-string-123456789
JWT_REFRESH_SECRET=super-secret-refresh-key-change-this-to-another-random-string-987654321
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# OAuth (Opsiyonel - şimdilik boş bırakabilirsiniz)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# Frontend URL (Adım 3'ten sonra güncelleyeceksiniz)
FRONTEND_URL=https://discord-clone-frontend.onrender.com

# CORS
CORS_ORIGIN=https://discord-clone-frontend.onrender.com

# File Upload
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,image/webp,text/plain,application/pdf
UPLOAD_DIR=./uploads

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 2.5. Plan Seçimi

- **Instance Type:** Free
- **Auto-Deploy:** Yes (otomatik deployment için)

### 2.6. Deploy!

1. **Create Web Service** butonuna tıklayın
2. Deployment başlayacak (5-10 dakika sürebilir)
3. Logları izleyin: **Logs** sekmesi

### 2.7. Veritabanı Migration

Deployment tamamlandıktan sonra:

1. **Shell** sekmesine gidin
2. Şu komutu çalıştırın:

```bash
npx prisma migrate deploy
```

3. Demo verileri eklemek için (opsiyonel):

```bash
npm run prisma:seed
```

### 2.8. Backend URL'ini Kopyalayın

Deployment tamamlandığında üstte göreceğiniz URL'i kopyalayın:
```
https://discord-clone-backend.onrender.com
```

---

## 🎨 Adım 3: Frontend Deployment (Render Static Site)

### 3.1. Yeni Static Site Oluşturun

1. Render Dashboard → **New +** → **Static Site**
2. Aynı GitHub repository'yi seçin

### 3.2. Static Site Ayarları

```
Name: discord-clone-frontend
Region: Oregon (US West) veya Ohio (US East)
Branch: main
Root Directory: frontend
Build Command: npm install && npm run build
Publish Directory: dist
```

### 3.3. Environment Variables

```env
VITE_API_URL=https://discord-clone-backend.onrender.com
VITE_WS_URL=wss://discord-clone-backend.onrender.com
```

**ÖNEMLİ:** `discord-clone-backend` kısmını kendi backend URL'inizle değiştirin!

### 3.4. Deploy!

1. **Create Static Site** butonuna tıklayın
2. Build başlayacak (3-5 dakika)

### 3.5. Frontend URL'ini Alın

Deployment tamamlandığında:
```
https://discord-clone-frontend.onrender.com
```

---

## 🔄 Adım 4: Backend'i Güncelleme

Frontend URL'inizi aldıktan sonra, backend environment variables'ı güncelleyin:

1. Backend service'e gidin
2. **Environment** sekmesi
3. `FRONTEND_URL` ve `CORS_ORIGIN` değerlerini güncelleyin:

```env
FRONTEND_URL=https://discord-clone-frontend.onrender.com
CORS_ORIGIN=https://discord-clone-frontend.onrender.com
```

4. **Save Changes** → Otomatik re-deploy olacak

---

## ✅ Adım 5: Test Edin!

### Frontend'i Açın

```
https://discord-clone-frontend.onrender.com
```

### Demo Kullanıcı ile Giriş

```
Email: demo@example.com
Şifre: demo1234
```

Veya yeni hesap oluşturun!

---

## 🐛 Sorun Giderme

### Backend Deploy Hataları

**Hata: Prisma migration failed**
```bash
# Shell'de çalıştırın:
npx prisma migrate deploy --schema=./prisma/schema.prisma
```

**Hata: Redis connection failed**
- Upstash Redis URL'ini kontrol edin
- `rediss://` (SSL) kullandığınızdan emin olun

**Hata: Database connection timeout**
- Neon PostgreSQL URL'ini kontrol edin
- `sslmode=require` parametresinin olduğundan emin olun

### Frontend Deploy Hataları

**Hata: Build failed**
```bash
# Lokal olarak test edin:
cd frontend
npm install
npm run build
```

**Hata: API connection failed**
- `VITE_API_URL` doğru mu kontrol edin
- Backend'in çalıştığından emin olun
- CORS ayarlarını kontrol edin

### WebSocket Bağlantı Sorunu

**Hata: WebSocket connection failed**
- `VITE_WS_URL` değerini `wss://` (SSL) ile başlatın
- Backend'de CORS ayarlarını kontrol edin

---

## 📊 Performans İpuçları

### Free Tier Limitler

**Render Free Plan:**
- ✅ 750 saat/ay (1 servis için yeterli)
- ✅ Otomatik sleep (15 dakika inaktivite sonrası)
- ✅ İlk istek 30-60 saniye sürebilir (cold start)

**Upstash Free Plan:**
- ✅ 10,000 komut/gün
- ✅ 256 MB depolama

**Neon Free Plan:**
- ✅ 0.5 GB depolama
- ✅ 1 proje

### Cold Start Çözümü

Backend'in uyumasını önlemek için:

1. **[Cron-job.org](https://cron-job.org)** hesabı oluşturun
2. Yeni cron job ekleyin:
   - URL: `https://discord-clone-backend.onrender.com/health`
   - Interval: Her 10 dakikada bir
3. Bu, backend'i sürekli aktif tutar

---

## 🔐 Güvenlik Kontrol Listesi

- ✅ JWT_SECRET ve JWT_REFRESH_SECRET güçlü ve benzersiz
- ✅ Environment variables Render'da güvenli şekilde saklanıyor
- ✅ .env dosyaları GitHub'a yüklenmemiş (.gitignore'da)
- ✅ CORS sadece frontend URL'ine izin veriyor
- ✅ Rate limiting aktif
- ✅ SSL/TLS (HTTPS) otomatik aktif (Render tarafından)

---

## 🚀 Deployment Sonrası

### Custom Domain (Opsiyonel)

Kendi domain'inizi bağlamak için:

1. Render Dashboard → Service → **Settings**
2. **Custom Domain** → Domain ekleyin
3. DNS kayıtlarını güncelleyin (Render talimatları verecek)

### Monitoring

**Render Dashboard'da:**
- **Metrics:** CPU, Memory, Request count
- **Logs:** Real-time log stream
- **Events:** Deploy history

### Güncelleme

```bash
# Kod değişikliği yaptıktan sonra:
git add .
git commit -m "Update: yeni özellik"
git push origin main

# Render otomatik deploy edecek!
```

---

## 📝 Hızlı Referans

### Backend URL
```
https://discord-clone-backend.onrender.com
```

### Frontend URL
```
https://discord-clone-frontend.onrender.com
```

### API Health Check
```
https://discord-clone-backend.onrender.com/health
```

### Demo Kullanıcı
```
Email: demo@example.com
Password: demo1234
```

---

## 🎉 Tebrikler!

Discord Clone projeniz artık canlı! 🚀

### Sonraki Adımlar

1. ✅ Arkadaşlarınızla paylaşın
2. ✅ Yeni özellikler ekleyin
3. ✅ GitHub'da star verin ⭐
4. ✅ Portfolio'nuza ekleyin

### Destek

Sorun yaşarsanız:
- Render Logs'u kontrol edin
- GitHub Issues açın
- Render Community'ye sorun

---

**Not:** Free tier kullanıyorsanız, servisler 15 dakika inaktivite sonrası uyur. İlk istek 30-60 saniye sürebilir.

**İpucu:** Production kullanımı için Render'ın ücretli planını düşünün (cold start yok, daha iyi performans).

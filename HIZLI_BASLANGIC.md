# ⚡ Hızlı Başlangıç Rehberi

## 🎯 3 Adımda Canlıya Alın!

### 📋 Önce Bunları Hazırlayın

1. ✅ **GitHub hesabı** (varsa giriş yapın)
2. ✅ **Render hesabı** → [render.com](https://render.com) (ücretsiz kayıt)
3. ✅ **Neon PostgreSQL** (zaten var ✓)

---

## 🚀 ADIM 1: GitHub'a Yükleyin (2 dakika)

### Windows PowerShell'de:

```powershell
# Proje klasörüne gidin
cd "C:\Users\yazar\OneDrive\Desktop\windsurf discord\CascadeProjects\windsurf-project"

# Git başlat
git init
git add .
git commit -m "Discord Clone ilk commit"

# GitHub'da yeni repo oluşturun: discord-clone
# Sonra bağlayın (KULLANICI_ADINIZ yerine kendi kullanıcı adınızı yazın):
git remote add origin https://github.com/KULLANICI_ADINIZ/discord-clone.git
git branch -M main
git push -u origin main
```

✅ **Tamamlandı!** GitHub'da kodunuz artık görünüyor.

---

## 🔧 ADIM 2: Redis Hazırlayın (3 dakika)

### Upstash Redis Oluşturma

1. **[upstash.com](https://upstash.com)** → Kayıt olun (GitHub ile)
2. **Console** → **Create Database**
3. Ayarlar:
   ```
   Name: discord-redis
   Type: Regional
   Region: US-East-1
   ```
4. **Create** tıklayın
5. **REST API** sekmesinden bu 2 değeri kopyalayın:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`

📝 **Not defterine kaydedin**, birazdan lazım olacak!

---

## 🌐 ADIM 3: Render'da Yayınlayın (10 dakika)

### A) Backend Servisi

1. **[dashboard.render.com](https://dashboard.render.com)** → Giriş yapın
2. **New +** → **Web Service**
3. **Connect GitHub** → `discord-clone` repo'nuzu seçin
4. Ayarlar:

```
Name: discord-clone-backend
Region: Oregon (US West)
Branch: main
Root Directory: backend
Runtime: Node
Build Command: npm install && npx prisma generate && npm run build
Start Command: npm start
Instance Type: Free
```

5. **Environment Variables** → **Add Environment Variable** (hepsini ekleyin):

```env
NODE_ENV=production
PORT=5000

# Database (Neon - değiştirmeyin!)
DATABASE_URL=postgresql://neondb_owner:npg_AlnjPImEZa45@ep-divine-cake-adrux6t7-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require
DIRECT_URL=postgresql://neondb_owner:npg_AlnjPImEZa45@ep-divine-cake-adrux6t7.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require

# Redis (Upstash'den kopyaladığınız değerler)
REDIS_URL=rediss://default:BURAYA_UPSTASH_TOKEN@BURAYA_UPSTASH_URL:6379

# JWT (rastgele güçlü şifreler oluşturun)
JWT_SECRET=super-secret-jwt-key-12345-CHANGE-THIS
JWT_REFRESH_SECRET=super-secret-refresh-key-67890-CHANGE-THIS
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Frontend (şimdilik boş, sonra dolduracağız)
FRONTEND_URL=https://discord-clone-frontend.onrender.com
CORS_ORIGIN=https://discord-clone-frontend.onrender.com

# Diğerleri
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,image/webp
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

6. **Create Web Service** → Deploy başlayacak (5-10 dakika)

7. **Deploy tamamlandıktan sonra** → **Shell** sekmesi → Şu komutu çalıştırın:

```bash
npx prisma migrate deploy
npm run prisma:seed
```

8. **Backend URL'inizi kopyalayın** (üstte görünüyor):
   ```
   https://discord-clone-backend-XXXX.onrender.com
   ```

---

### B) Frontend Servisi

1. **Render Dashboard** → **New +** → **Static Site**
2. Aynı GitHub repo'yu seçin
3. Ayarlar:

```
Name: discord-clone-frontend
Region: Oregon (US West)
Branch: main
Root Directory: frontend
Build Command: npm install && npm run build
Publish Directory: dist
```

4. **Environment Variables**:

```env
VITE_API_URL=https://discord-clone-backend-XXXX.onrender.com
VITE_WS_URL=wss://discord-clone-backend-XXXX.onrender.com
```

**ÖNEMLİ:** `XXXX` kısmını kendi backend URL'inizle değiştirin!

5. **Create Static Site** → Build başlayacak (3-5 dakika)

6. **Frontend URL'inizi kopyalayın**:
   ```
   https://discord-clone-frontend-YYYY.onrender.com
   ```

---

### C) Backend'i Güncelle (Son Adım!)

1. **Backend service'e** geri dönün
2. **Environment** sekmesi
3. Bu 2 değişkeni güncelleyin:

```env
FRONTEND_URL=https://discord-clone-frontend-YYYY.onrender.com
CORS_ORIGIN=https://discord-clone-frontend-YYYY.onrender.com
```

4. **Save Changes** → Otomatik re-deploy olacak (2-3 dakika)

---

## 🎉 TAMAMLANDI!

### Uygulamanızı Açın

```
https://discord-clone-frontend-YYYY.onrender.com
```

### Demo Kullanıcı ile Giriş

```
Email: demo@example.com
Şifre: demo1234
```

Veya **Kayıt Ol** ile yeni hesap oluşturun!

---

## ⚠️ Önemli Notlar

### Free Tier Özellikleri

- ✅ Tamamen ücretsiz
- ⚠️ 15 dakika inaktivite sonrası uyur
- ⏱️ İlk açılış 30-60 saniye sürebilir (cold start)
- ✅ 750 saat/ay kullanım hakkı

### Cold Start Çözümü

**Cron-job.org** ile backend'i aktif tutun:

1. [cron-job.org](https://cron-job.org) → Kayıt ol
2. **Create cronjob**:
   ```
   URL: https://discord-clone-backend-XXXX.onrender.com/health
   Interval: Her 10 dakikada bir
   ```
3. Kaydet → Backend artık hiç uyumayacak!

---

## 🐛 Sorun mu Var?

### Backend açılmıyor

1. Render Dashboard → Backend service → **Logs**
2. Hata mesajını okuyun
3. Environment variables'ları kontrol edin

### Frontend açılmıyor

1. `VITE_API_URL` doğru mu?
2. Backend çalışıyor mu?
3. Browser console'da hata var mı? (F12)

### WebSocket bağlanmıyor

- `VITE_WS_URL` değeri `wss://` ile başlamalı (SSL)
- CORS ayarlarını kontrol edin

---

## 📱 Paylaşın!

Uygulamanız canlı! Artık:

- ✅ Arkadaşlarınızla paylaşabilirsiniz
- ✅ Portfolio'nuza ekleyebilirsiniz
- ✅ CV'nizde gösterebilirsiniz

---

## 🔄 Güncelleme Yapmak

Kod değiştirdiğinizde:

```bash
git add .
git commit -m "Yeni özellik eklendi"
git push origin main
```

Render otomatik deploy edecek! 🚀

---

## 💡 İpuçları

### Custom Domain Eklemek

1. Backend/Frontend service → **Settings**
2. **Custom Domain** → Domain ekle
3. DNS ayarlarını yap (Render talimat verecek)

### Performans İyileştirme

- Ücretli plan kullanın (cold start yok)
- CDN ekleyin
- Image optimization yapın

---

## 📞 Destek

Sorun yaşarsanız:

1. **Logs'u kontrol edin** (Render Dashboard)
2. **Environment variables'ları doğrulayın**
3. **GitHub Issues** açın

---

**Tebrikler! 🎊 Discord Clone projeniz artık canlıda!**

**URL'nizi kaydedin ve paylaşın! 🚀**

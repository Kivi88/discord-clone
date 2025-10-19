# Discord Clone - Kurulum Rehberi

## 🚀 Hızlı Başlangıç (Docker ile)

### Gereksinimler
- Docker Desktop (Windows için)
- Git

### Adımlar

1. **Projeyi klonlayın veya indirin**

2. **Environment dosyalarını oluşturun**

```bash
# Ana dizinde
cp .env.example .env

# Backend için
cd backend
cp .env.example .env

# Frontend için
cd ../frontend
cp .env.example .env
```

3. **.env dosyalarını düzenleyin**

Ana `.env` dosyasında şifreleri ve secret'ları değiştirin:
```env
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production
POSTGRES_PASSWORD=your-strong-password
```

4. **Docker Compose ile başlatın**

```bash
# Ana dizine dönün
cd ..

# Tüm servisleri başlat
docker-compose up -d
```

5. **Veritabanı migration'larını çalıştırın**

```bash
docker-compose exec backend npm run prisma:migrate
```

6. **Demo verileri ekleyin (opsiyonel)**

```bash
docker-compose exec backend npm run prisma:seed
```

7. **Uygulamayı açın**

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Demo kullanıcı: demo@example.com / demo1234

## 🛠️ Manuel Kurulum (Docker olmadan)

### Gereksinimler
- Node.js 20+
- PostgreSQL 15+
- Redis 7+

### Backend Kurulumu

```bash
cd backend

# Bağımlılıkları yükle
npm install

# .env dosyasını oluştur ve düzenle
cp .env.example .env

# PostgreSQL veritabanını oluştur
# psql -U postgres
# CREATE DATABASE discord_db;

# Prisma migration
npm run prisma:migrate

# Seed data (opsiyonel)
npm run prisma:seed

# Development modunda başlat
npm run dev
```

### Frontend Kurulumu

```bash
cd frontend

# Bağımlılıkları yükle
npm install

# .env dosyasını oluştur ve düzenle
cp .env.example .env

# Development modunda başlat
npm run dev
```

## 🔧 Yapılandırma

### Backend Environment Değişkenleri

```env
NODE_ENV=development
PORT=5000

# Database
DATABASE_URL=postgresql://discord:discord123@localhost:5432/discord_db

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# OAuth (opsiyonel)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment Değişkenleri

```env
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000
```

## 📦 Production Build

### Docker ile Production

```bash
# Production modunda başlat
docker-compose -f docker-compose.yml --profile production up -d
```

### Manuel Production Build

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 🧪 Test

```bash
# Backend testleri
cd backend
npm test

# Frontend testleri
cd frontend
npm test
```

## 🐛 Sorun Giderme

### Docker sorunları

**Port zaten kullanımda:**
```bash
# Çalışan container'ları kontrol et
docker ps

# Belirli bir container'ı durdur
docker stop discord-clone-backend
```

**Veritabanı bağlantı hatası:**
```bash
# PostgreSQL container'ının çalıştığından emin ol
docker-compose ps

# Logları kontrol et
docker-compose logs postgres
```

### Node.js sorunları

**Module bulunamadı:**
```bash
# node_modules'ı temizle ve yeniden yükle
rm -rf node_modules package-lock.json
npm install
```

**Port zaten kullanımda:**
```bash
# Windows'ta portu kullanan process'i bul
netstat -ano | findstr :5000

# Process'i sonlandır
taskkill /PID <PID> /F
```

## 📚 Ek Kaynaklar

- [API Dokümantasyonu](http://localhost:5000/api-docs)
- [Prisma Studio](http://localhost:5555) - `npm run prisma:studio`
- [React DevTools](https://react.dev/learn/react-developer-tools)

## 🔐 Güvenlik Notları

1. **Production'da mutlaka değiştirin:**
   - JWT_SECRET
   - JWT_REFRESH_SECRET
   - POSTGRES_PASSWORD
   - Tüm varsayılan şifreler

2. **HTTPS kullanın:**
   - Production'da SSL sertifikası ekleyin
   - Let's Encrypt ile ücretsiz SSL

3. **Environment dosyalarını koruyun:**
   - .env dosyalarını asla commit etmeyin
   - .gitignore'da olduğundan emin olun

## 💡 İpuçları

- **Hot Reload:** Development modunda kod değişiklikleri otomatik yansır
- **Database GUI:** Prisma Studio ile veritabanını görsel olarak yönetin
- **Logs:** `docker-compose logs -f` ile tüm logları takip edin
- **Restart:** `docker-compose restart backend` ile sadece backend'i yeniden başlatın

## 🆘 Yardım

Sorun yaşıyorsanız:
1. Logları kontrol edin
2. Environment değişkenlerini doğrulayın
3. Port çakışmalarını kontrol edin
4. Docker container'larının çalıştığından emin olun

---

**Başarılı kurulum! 🎉**

Demo kullanıcı ile giriş yapabilir veya yeni hesap oluşturabilirsiniz.

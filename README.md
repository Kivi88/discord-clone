# Discord Clone - Modern Real-Time Chat Platform

Modern, karanlık temalı, Discord benzeri gerçek zamanlı sohbet platformu.

## 🚀 Hızlı Başlangıç

**3 adımda canlıya alın!** → [HIZLI_BASLANGIC.md](HIZLI_BASLANGIC.md)

**Detaylı deployment rehberi** → [RENDER_DEPLOYMENT.md](RENDER_DEPLOYMENT.md)

**Kontrol listesi** → [KONTROL_LISTESI.md](KONTROL_LISTESI.md)

### ⚡ Neon PostgreSQL ile Hazır!

Bu proje **Neon PostgreSQL** (serverless) ile yapılandırılmıştır ve **Render** platformunda ücretsiz olarak yayınlanabilir.

## 🚀 Özellikler

### Temel Özellikler
- ✅ Gerçek zamanlı mesajlaşma (WebSocket/Socket.IO)
- ✅ Sunucu ve kanal yönetimi
- ✅ Metin ve ses kanalları
- ✅ Özel mesajlaşma (DM) sistemi
- ✅ Dosya paylaşımı ve önizleme
- ✅ Emoji ve sticker desteği
- ✅ Markdown desteği (bold, italic, code blocks)
- ✅ @mention sistemi
- ✅ Mesaj tepkileri (reactions)

### Yönetim ve Güvenlik
- ✅ Rol tabanlı izin sistemi
- ✅ Moderasyon araçları (mute, ban, kick)
- ✅ Audit log sistemi
- ✅ JWT kimlik doğrulama
- ✅ OAuth entegrasyonu (Google, GitHub)
- ✅ XSS ve CSRF koruması
- ✅ Rate limiting
- ✅ Güvenli dosya yükleme

### Kullanıcı Deneyimi
- ✅ Karanlık/Aydınlık tema geçişi
- ✅ Responsive tasarım (mobil uyumlu)
- ✅ Smooth animasyonlar
- ✅ Infinite scroll
- ✅ Toast bildirimleri
- ✅ Klavye navigasyonu
- ✅ WCAG AA erişilebilirlik

## 🛠️ Teknoloji Stack

### Frontend
- **Framework:** React 18 + TypeScript
- **Styling:** Tailwind CSS + CSS Custom Properties
- **State Management:** Zustand
- **Real-time:** Socket.IO Client
- **HTTP Client:** Axios
- **Form Validation:** Zod + React Hook Form
- **Markdown:** react-markdown
- **Icons:** Lucide React
- **Animations:** Framer Motion

### Backend
- **Runtime:** Node.js 20+
- **Framework:** Express.js
- **Language:** TypeScript
- **Real-time:** Socket.IO
- **Database:** PostgreSQL 15+
- **ORM:** Prisma
- **Cache:** Redis
- **Authentication:** JWT + Passport.js
- **File Upload:** Multer + AWS S3
- **Validation:** Zod
- **Security:** Helmet, bcrypt, rate-limiter

### DevOps
- **Containerization:** Docker + Docker Compose
- **Reverse Proxy:** Nginx
- **SSL:** Let's Encrypt
- **CI/CD:** GitHub Actions
- **Monitoring:** Sentry
- **Testing:** Jest + Supertest + Playwright

## 📁 Proje Yapısı

```
windsurf-project/
├── backend/                 # Backend API ve WebSocket sunucusu
│   ├── src/
│   │   ├── config/         # Yapılandırma dosyaları
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Prisma modelleri
│   │   ├── routes/         # API routes
│   │   ├── services/       # İş mantığı servisleri
│   │   ├── socket/         # WebSocket handlers
│   │   ├── utils/          # Yardımcı fonksiyonlar
│   │   └── server.ts       # Ana sunucu dosyası
│   ├── prisma/             # Veritabanı şemaları
│   ├── tests/              # Test dosyaları
│   ├── .env.example        # Örnek environment değişkenleri
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── frontend/               # React frontend uygulaması
│   ├── public/
│   ├── src/
│   │   ├── components/     # React bileşenleri
│   │   ├── contexts/       # React contexts
│   │   ├── hooks/          # Custom hooks
│   │   ├── layouts/        # Layout bileşenleri
│   │   ├── pages/          # Sayfa bileşenleri
│   │   ├── services/       # API servisleri
│   │   ├── store/          # Zustand store
│   │   ├── styles/         # Global stiller
│   │   ├── types/          # TypeScript tipleri
│   │   ├── utils/          # Yardımcı fonksiyonlar
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
├── nginx/                  # Nginx yapılandırması
│   └── nginx.conf
├── docker-compose.yml      # Docker Compose yapılandırması
├── .gitignore
└── README.md
```

## 🎨 Tasarım Sistemi

### Renk Paleti

#### Dark Theme (Varsayılan)
- **Background:** `#0f1720` (Ana zemin)
- **Surface:** `#121620` (Paneller)
- **Text Primary:** `#e6eef6`
- **Text Secondary:** `#9aa4b2`
- **Accent Primary:** `#6ee7b7` (Teal)
- **Accent Secondary:** `#8b5cf6` (Mor)
- **Error:** `#ff7b7b`
- **Success:** `#7ee787`

#### Light Theme
- **Background:** `#f4f5f7`
- **Surface:** `#ffffff`
- **Text Primary:** `#1f2937`
- **Text Secondary:** `#6b7280`
- **Accent Primary:** `#6ee7b7`
- **Accent Secondary:** `#8b5cf6`
- **Error:** `#ef4444`
- **Success:** `#10b981`

### Tipografi
- **Font Family:** Inter, IBM Plex Sans
- **Headings:** 600 weight
- **Body:** 400 weight
- **Code:** JetBrains Mono

### Spacing
- **Base:** 8px
- **Scale:** 8, 16, 24, 32, 40, 48, 64, 80

### Border Radius
- **Small:** 4px
- **Medium:** 8px
- **Large:** 12px
- **Full:** 9999px (circles)

### Shadows
- **Small:** `0 2px 8px rgba(0, 0, 0, 0.1)`
- **Medium:** `0 4px 12px rgba(0, 0, 0, 0.15)`
- **Large:** `0 8px 24px rgba(0, 0, 0, 0.2)`

### Animations
- **Duration:** 150-250ms
- **Easing:** `cubic-bezier(0.4, 0, 0.2, 1)`

## 🚀 Kurulum

### Gereksinimler
- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- Docker & Docker Compose (opsiyonel)

### Docker ile Kurulum (Önerilen)

```bash
# Repository'yi klonlayın
git clone <repo-url>
cd windsurf-project

# Environment değişkenlerini ayarlayın
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Docker Compose ile başlatın
docker-compose up -d

# Veritabanı migration'larını çalıştırın
docker-compose exec backend npm run prisma:migrate

# Seed data ekleyin (opsiyonel)
docker-compose exec backend npm run prisma:seed
```

Uygulama şu adreslerde çalışacak:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- WebSocket: ws://localhost:5000

### Manuel Kurulum

#### Backend

```bash
cd backend

# Bağımlılıkları yükleyin
npm install

# Environment değişkenlerini ayarlayın
cp .env.example .env
# .env dosyasını düzenleyin

# Veritabanını oluşturun
npm run prisma:migrate

# Development modunda başlatın
npm run dev

# Production build
npm run build
npm start
```

#### Frontend

```bash
cd frontend

# Bağımlılıkları yükleyin
npm install

# Environment değişkenlerini ayarlayın
cp .env.example .env
# .env dosyasını düzenleyin

# Development modunda başlatın
npm run dev

# Production build
npm run build
npm run preview
```

## 🧪 Test

```bash
# Backend testleri
cd backend
npm run test
npm run test:coverage

# Frontend testleri
cd frontend
npm run test
npm run test:e2e

# Tüm testleri çalıştır
npm run test:all
```

## 📝 API Dokümantasyonu

API dokümantasyonu Swagger/OpenAPI ile sağlanmaktadır:
- Development: http://localhost:5000/api-docs
- Production: https://your-domain.com/api-docs

### Ana Endpoint'ler

#### Authentication
- `POST /api/auth/register` - Kullanıcı kaydı
- `POST /api/auth/login` - Giriş
- `POST /api/auth/refresh` - Token yenileme
- `GET /api/auth/oauth/google` - Google OAuth
- `GET /api/auth/oauth/github` - GitHub OAuth

#### Users
- `GET /api/users/me` - Mevcut kullanıcı bilgisi
- `PATCH /api/users/me` - Profil güncelleme
- `PATCH /api/users/me/avatar` - Avatar yükleme
- `PATCH /api/users/me/status` - Durum güncelleme

#### Servers
- `GET /api/servers` - Sunucu listesi
- `POST /api/servers` - Sunucu oluştur
- `GET /api/servers/:id` - Sunucu detayı
- `PATCH /api/servers/:id` - Sunucu güncelle
- `DELETE /api/servers/:id` - Sunucu sil

#### Channels
- `GET /api/servers/:serverId/channels` - Kanal listesi
- `POST /api/servers/:serverId/channels` - Kanal oluştur
- `PATCH /api/channels/:id` - Kanal güncelle
- `DELETE /api/channels/:id` - Kanal sil

#### Messages
- `GET /api/channels/:channelId/messages` - Mesaj geçmişi
- `POST /api/channels/:channelId/messages` - Mesaj gönder
- `PATCH /api/messages/:id` - Mesaj düzenle
- `DELETE /api/messages/:id` - Mesaj sil
- `POST /api/messages/:id/reactions` - Tepki ekle

## 🔒 Güvenlik

### Uygulanan Güvenlik Önlemleri
- ✅ JWT token tabanlı kimlik doğrulama
- ✅ Bcrypt ile şifre hashleme
- ✅ Rate limiting (API ve WebSocket)
- ✅ CORS yapılandırması
- ✅ Helmet.js güvenlik başlıkları
- ✅ XSS koruması (input sanitization)
- ✅ CSRF token'ları
- ✅ SQL injection koruması (Prisma ORM)
- ✅ Güvenli dosya yükleme (MIME type validation)
- ✅ Environment değişkenleri ile secret yönetimi
- ✅ HTTPS/WSS zorunluluğu (production)

### Güvenlik Best Practices
- Asla `.env` dosyalarını commit etmeyin
- Production'da güçlü JWT secret kullanın
- HTTPS/WSS kullanın
- Düzenli güvenlik güncellemeleri yapın
- Audit log'ları takip edin

## 🌐 Deployment

### Vercel (Frontend)

```bash
cd frontend
vercel --prod
```

### Railway/Render (Backend)

```bash
# Railway CLI
cd backend
railway up

# Render
# GitHub repository'nizi bağlayın ve otomatik deploy edin
```

### AWS/DigitalOcean (Full Stack)

```bash
# Docker Compose ile deploy
docker-compose -f docker-compose.prod.yml up -d

# Nginx reverse proxy yapılandırın
# SSL sertifikası ekleyin (Let's Encrypt)
```

## 📊 Performans

### Optimizasyon Teknikleri
- ✅ Redis caching (son mesajlar, kullanıcı oturumları)
- ✅ Lazy loading (bileşenler ve görseller)
- ✅ Virtualized message list (react-window)
- ✅ Image optimization (WebP, lazy loading)
- ✅ Code splitting (React.lazy)
- ✅ WebSocket connection pooling
- ✅ Database indexing
- ✅ CDN kullanımı (statik dosyalar)

### Hedef Metrikler
- API yanıt süresi: < 200ms
- WebSocket latency: < 50ms
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: > 90

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

### Commit Konvansiyonları
- `feat:` Yeni özellik
- `fix:` Bug fix
- `docs:` Dokümantasyon
- `style:` Kod formatı
- `refactor:` Kod refactoring
- `test:` Test ekleme/düzenleme
- `chore:` Bakım işleri

## 📄 Lisans

MIT License - Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 👥 Ekip

- **Developer:** Your Name
- **Designer:** Your Name
- **DevOps:** Your Name

## 🙏 Teşekkürler

- Discord - İlham kaynağı
- React Team
- Socket.IO Team
- Tüm açık kaynak katkıda bulunanlar

## 📞 İletişim

- **Email:** your-email@example.com
- **Discord:** YourDiscord#1234
- **GitHub:** [@yourusername](https://github.com/yourusername)

---

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!

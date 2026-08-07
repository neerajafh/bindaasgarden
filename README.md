# Bindaas Garden

Premium luxury landscaping company website — **Bring Nature Into Your Life**.

Monorepo with a Next.js 15 frontend and Laravel 12 + Filament backend.

## Structure

```
├── frontend/          Next.js 15 · React 19 · TypeScript · Tailwind · GSAP · Framer Motion
└── backend/           Laravel 12 · Sanctum · Filament Admin · MySQL-ready API
```

## Features

- Luxury marketing site with immersive homepage, services, projects, shop, plant rental, kitchen garden, blog, booking & contact
- SEO: dynamic metadata, Open Graph, Twitter cards, JSON-LD, sitemap, robots
- Forms wired to Laravel API with rate limiting (graceful mock fallback)
- Filament CMS for projects, blogs, services, products, plants, leads, bookings, settings & more

## Frontend

```bash
cd frontend
cp .env.example .env.local   # optional
npm install
npm run dev                  # http://localhost:3000
npm run build
```

Environment:

```
NEXT_PUBLIC_SITE_URL=https://bindaasgarden.com
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

## Backend

```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
# Configure DB in .env (SQLite works locally out of the box)
php artisan migrate --seed
php artisan serve            # http://localhost:8000
```

Admin panel: `http://localhost:8000/admin`

- Email: `admin@bindaasgarden.com`
- Password: `password`

API base: `http://localhost:8000/api/v1`

### Key endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/home` | Homepage aggregate |
| GET | `/services`, `/services/{slug}` | Services |
| GET | `/projects`, `/projects/{slug}` | Projects |
| GET | `/products`, `/products/{slug}` | Products |
| GET | `/plants`, `/blog`, `/testimonials` | Catalog & content |
| POST | `/contact`, `/bookings`, `/leads` | Forms (throttled) |

## Design system

- Forest green · olive · ivory · gold accent
- Display: Cormorant Garamond · Body: Outfit
- Glassmorphism, soft shadows, rounded luxury surfaces
- Motion: GSAP hero reveals, Framer Motion scroll fades, Lenis smooth scroll, Swiper testimonials

## Deployment

- **Frontend:** Vercel
- **Backend:** Laravel VPS behind Nginx + Cloudflare
- Configure CORS origins for production domain in `backend/config/cors.php`

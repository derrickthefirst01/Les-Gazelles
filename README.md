# Les Gazelles Nursery and Primary School — Website

A public advertising website for **Les Gazelles Nursery and Primary School**, Musamvu, Karenge,
Kibungo, Ngoma District, Eastern Province, Rwanda.

The site is a genuine **multi-page application**: every page is its own HTML entry with full page
loads and real URLs. It is **not** a school management system — there are no pupil, parent or
teacher accounts, no attendance, exams or academic dashboards. The only login is the administrator
content studio for photographs and enquiries.

> **Slogan:** Building bright futures through quality education.

## Contents

- [What is included](#what-is-included)
- [Pages and URLs](#pages-and-urls)
- [Technology](#technology)
- [Requirements](#requirements)
- [Local setup](#local-setup)
- [Administrator access](#administrator-access)
- [Environment variables](#environment-variables)
- [Photo pipeline](#photo-pipeline)
- [Demonstration photographs](#demonstration-photographs)
- [Enquiries](#enquiries)
- [Production build](#production-build)
- [SEO checklist](#seo-checklist)
- [Privacy and honesty notes](#privacy-and-honesty-notes)

## What is included

- Full public website: Home, About, Mission & Vision, Academics, Pre-Primary (PPR), Primary (PR),
  Admissions, School Life, News & Events, Gallery and Contact.
- Hero carousel and live gallery fed from MongoDB, with real-time updates over Socket.IO.
- Administrator photo studio: upload, edit, publish/unpublish, replace and delete photographs.
- Automatic image optimisation into 400 / 800 / 1600 px WebP versions with blur placeholders.
- Admission and contact enquiry forms stored in MongoDB, with a private enquiry inbox for staff.
- WhatsApp floating button, click-to-call, email links and directions.
- Responsive layout, accessible navigation, skip link, reduced-motion support and per-page SEO tags.
- Sitemap, robots rules, custom 404 page and `noindex` on all admin pages.

## Pages and URLs

| Page | Development URL | Source |
| --- | --- | --- |
| Home | `/` | `frontend/index.html` |
| About | `/about/` | `frontend/about/index.html` |
| Mission & Vision | `/mission-vision/` | `frontend/mission-vision/index.html` |
| Academics | `/academics/` | `frontend/academics/index.html` |
| Pre-Primary (PPR) | `/pre-primary/` | `frontend/pre-primary/index.html` |
| Primary (PR) | `/primary/` | `frontend/primary/index.html` |
| Admissions | `/admissions/` | `frontend/admissions/index.html` |
| School Life | `/school-life/` | `frontend/school-life/index.html` |
| News & Events | `/news/` | `frontend/news/index.html` |
| Gallery | `/gallery/` | `frontend/gallery/index.html` |
| Contact | `/contact/` | `frontend/contact/index.html` |
| Admin sign-in | `/admin/` | `frontend/admin/index.html` |
| Photo studio | `/admin/photos/` | `frontend/admin/photos/index.html` |
| Enquiry inbox | `/admin/enquiries/` | `frontend/admin/enquiries/index.html` |
| Not found | any unknown path | `frontend/404.html` |

All internal links are normal `<a href>` links. Navigating between pages performs a full page load.

## Technology

- **Frontend:** React 18, Vite 5 (MPA mode), TailwindCSS 3, Framer Motion 11, lucide-react,
  react-hot-toast, socket.io-client.
- **Backend:** Node.js, Express 4, Mongoose 8, MongoDB, JSON Web Tokens, express-rate-limit,
  Multer (memory storage), Sharp, Socket.IO.
- **Fonts:** Playfair Display (headings) and Manrope (body), loaded from Google Fonts.
- **Visual style:** a black-and-white editorial palette — near-black `#0A0A0A`, pure black
  `#000000`, graphite `#52525B`, warm greys `#8A8A84` and `#E8E7E1`, paper `#F6F5F1`,
  mist `#EBEAE5` and ink `#1A1A1A`. Serif Playfair Display headings against Manrope body text
  carry the contrast, with photography providing the only colour in the design.

## Requirements

- Node.js 18 or newer (developed with Node 24).
- npm 9 or newer.
- MongoDB 6 or newer running locally, or a MongoDB Atlas connection string.
- Sharp installs native binaries automatically during `npm install`.

## Local setup

1. Install dependencies for both apps:

   ```bash
   npm install
   npm run install:all
   ```

2. Create the backend environment file:

   ```bash
   cp backend/.env.example backend/.env
   ```

   Then edit `backend/.env` and set `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `JWT_SECRET`.

3. Seed the demonstration photo library (optional but recommended for a first preview):

   ```bash
   npm run seed
   ```

   The seed only runs when the photo library is empty. To rebuild it later:

   ```bash
   npm run seed -- --force
   ```

4. Start the API and the website together:

   ```bash
   npm run dev
   ```

   - Website: <http://localhost:5180>
   - API health check: <http://localhost:5100/api/health>

   The Vite dev server proxies `/api`, `/uploads` and `/socket.io` to the API on port 5100.

5. Sign in to the content studio at <http://localhost:5180/admin/>.

## Administrator access

Configure the administrator credentials in `backend/.env`:

| Field | Value |
| --- | --- |
| URL | <http://localhost:5180/admin/> (production: `/admin/`) |
| Email | `admin@lesgazelles.rw` |
| Password | Set a private value with `ADMIN_PASSWORD`. |

Set a strong `ADMIN_PASSWORD` and a long random `JWT_SECRET` in `backend/.env` before starting the
API. The repository's environment template uses placeholders on purpose; the API does not provide
default passwords or signing keys.

From the studio you can:

- Upload a photograph with a title, caption, category and publish state.
- Edit titles, captions, categories and ordering.
- Publish or unpublish a photograph instantly.
- Replace a demonstration image with an authentic school photograph (the demo label is removed).
- Delete a photograph and its generated image files.
- Review admission and contact enquiries, mark them read/closed, and delete them.

## Environment variables

Defined in `backend/.env`:

| Variable | Default | Purpose |
| --- | --- | --- |
| `NODE_ENV` | `development` | Set to `production` on the server. |
| `PORT` | `5100` | API port. |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/les_gazelles` | MongoDB connection string. |
| `ADMIN_EMAIL` | `admin@lesgazelles.rw` | Administrator sign-in email. |
| `ADMIN_PASSWORD` | Required; no fallback | Administrator password. |
| `JWT_SECRET` | Required; no fallback | Token signing secret. |
| `CLIENT_ORIGIN` | `http://localhost:5180` | Allowed browser origin for CORS and Socket.IO. |
| `MAX_UPLOAD_MB` | `15` | Maximum photograph upload size. |

## Photo pipeline

1. Multer keeps uploads in memory and rejects files above `MAX_UPLOAD_MB`.
2. Sharp auto-rotates the image and generates WebP versions at 400, 800 and 1600 px wide.
3. A small blurred data URL is stored for a smooth placeholder while images load.
4. Files are written under `backend/uploads/photos/` and served at `/uploads/...`.
5. The MongoDB `Photo` record stores titles, captions, category, publish state, order and the
   image metadata.
6. A Socket.IO `photos:changed` event tells open pages to refresh their photo lists immediately.

## Demonstration photographs

The six seeded photographs are **temporary demonstration images**, not authentic Les Gazelles
photographs. The public website labels them clearly wherever they appear. Replace them through
**Admin → Photo studio → Replace** when authentic school photographs are available; the label is
removed automatically for replaced images.

Categories available for photographs:

- School Environment
- Pre-Primary
- Primary
- Classrooms
- Learning Activities
- Events

## Enquiries

- Admission enquiries are submitted from `/admissions/`.
- General messages are submitted from `/contact/`.
- Both are stored in MongoDB and shown only in the signed-in inbox at `/admin/enquiries/`.
- Public submissions are rate limited to 12 per 15 minutes per connection.
- An enquiry starts a conversation with the school; it never confirms a place. The website says so
  on the form, in the success message and in the admissions FAQ.

## Production build

Build the static site:

```bash
npm run build
```

This emits every HTML entry and the custom 404 page into `frontend/dist/`. Start the API in
production mode:

```bash
NODE_ENV=production npm start
```

The Express server:

- serves the API under `/api`,
- serves generated images under `/uploads`,
- serves `frontend/dist` with directory indexes (`/about/` → `about/index.html`),
- returns `frontend/dist/404.html` for unknown page URLs,
- returns JSON 404 responses for unknown API routes.

Point `CLIENT_ORIGIN` at the public domain before starting the server, and use a process manager
such as PM2 or systemd. Put a TLS-terminating reverse proxy in front of the Node process.

## SEO checklist

- Replace the placeholder domain `https://www.lesgazelles.rw` in
  `frontend/public/sitemap.xml` and `frontend/public/robots.txt` with the real domain.
- Every public page has its own `<title>`, meta description, Open Graph and Twitter tags.
- Admin pages send `noindex, nofollow`.
- The sitemap lists all public pages and excludes `/admin/`.
- Update page titles and descriptions when content changes substantially.

## Privacy and honesty notes

This website intentionally avoids inventing school facts. It does not publish:

- registration numbers, awards, examination results or league positions,
- pupil, teacher or staff counts,
- fees, term dates or enrolment requirements that the school has not supplied,
- facilities or achievements that have not been verified.

Fees, available places, term dates, documents and visit arrangements are confirmed directly by the
school. Contact details published on the site:

- Phone: `+250 788 530 824`
- Email: `apape2007@gmail.com`
- Address: Musamvu, Karenge, Kibungo, Ngoma, Eastern Province, Rwanda

Enquiries contain families' contact details. Access is restricted to signed-in staff and should be
handled in line with the school's privacy obligations.

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const page = (...parts) => path.resolve(rootDir, ...parts);

const PAGE_ENTRIES = {
  '/about': '/about/index.html',
  '/mission-vision': '/mission-vision/index.html',
  '/academics': '/academics/index.html',
  '/pre-primary': '/pre-primary/index.html',
  '/primary': '/primary/index.html',
  '/teachers': '/teachers/index.html',
  '/admissions': '/admissions/index.html',
  '/apply': '/apply/index.html',
  '/school-life': '/school-life/index.html',
  '/news': '/news/index.html',
  '/gallery': '/gallery/index.html',
  '/contact': '/contact/index.html',
  '/developers': '/developers/index.html',
  '/admin': '/admin/index.html',
  '/sign-in': '/sign-in/index.html',
  '/sign-up': '/sign-up/index.html',
  '/account': '/account/index.html',
  '/admin/photos': '/admin/photos/index.html',
  '/admin/enquiries': '/admin/enquiries/index.html',
  '/admin/applications': '/admin/applications/index.html',
  '/admin/developers': '/admin/developers/index.html',
  '/admin/settings': '/admin/settings/index.html',
};

function cleanUrlsPlugin() {
  return {
    name: 'les-gazelles-clean-urls',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.method !== 'GET' || !req.url) return next();
        const [pathname, query] = req.url.split('?');
        const key = pathname.replace(/\/+$/, '') || '/';
        const target = PAGE_ENTRIES[key];
        if (target) {
          req.url = target + (query ? `?${query}` : '');
        }
        return next();
      });
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), cleanUrlsPlugin()],
  server: {
    port: 5180,
    proxy: {
      '/api': { target: 'http://localhost:5100', changeOrigin: true },
      '/uploads': { target: 'http://localhost:5100', changeOrigin: true },
      '/socket.io': { target: 'http://localhost:5100', ws: true, changeOrigin: true },
    },
  },
  build: {
    rollupOptions: {
      input: {
        home: page('index.html'),
        about: page('about/index.html'),
        missionVision: page('mission-vision/index.html'),
        academics: page('academics/index.html'),
        prePrimary: page('pre-primary/index.html'),
        primary: page('primary/index.html'),
        teachers: page('teachers/index.html'),
        admissions: page('admissions/index.html'),
        apply: page('apply/index.html'),
        schoolLife: page('school-life/index.html'),
        news: page('news/index.html'),
        gallery: page('gallery/index.html'),
        contact: page('contact/index.html'),
        developers: page('developers/index.html'),
        admin: page('admin/index.html'),
        signIn: page('sign-in/index.html'),
        signUp: page('sign-up/index.html'),
        account: page('account/index.html'),
        adminPhotos: page('admin/photos/index.html'),
        adminEnquiries: page('admin/enquiries/index.html'),
        adminApplications: page('admin/applications/index.html'),
        adminDevelopers: page('admin/developers/index.html'),
        adminSettings: page('admin/settings/index.html'),
        notFound: page('404.html'),
      },
    },
  },
});

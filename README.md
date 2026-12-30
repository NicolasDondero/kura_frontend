# Kura — Frontend Web

Aplicación web multi-tenant construida con **React 19**, **Vite 8**, **Tailwind CSS v4** y **TypeScript**. Desplegada en **Cloudflare Pages** (100% web, sin Electron).

## Estructura de ramas

- `development`: rama de integración.
- `dev1`: rama de desarrollo de features.

## Desarrollo local

```powershell
npm install
Copy-Item .env.example .env
npm run dev      # http://localhost:5173
```

Asegurate de tener corriendo `kura_backend` (`npm run dev` en `http://localhost:8787`) o ajustá `VITE_API_URL` en `.env`.

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo Vite en `http://localhost:5173`. |
| `npm run typecheck` | Verifica tipos con `tsc --noEmit`. |
| `npm run lint` | Ejecuta `oxlint`. |
| `npm run build` | Typecheck + build de producción en `dist/`. |
| `npm run preview` | Previsualiza el build de `dist/`. |

## Deploy en Cloudflare Pages

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable:** `VITE_API_URL` (`https://kura-backend-dev.<subdominio>.workers.dev/api` en preview/dev, o URL de prod en `main`).
- El archivo `public/_redirects` resuelve el fallback SPA (`/* /index.html 200`).

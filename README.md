# ESMORA — Architecture & Product Engineering Studio (`esmora.com.tr`)

Bespoke Web Platforms, E-Commerce, iOS & Android Mobile Applications, and Scalable Cloud SaaS engineering studio based in Kayseri, Turkey.

## Architectural Highlights
- **Semantic Dual-Theme Design System:** Pure CSS custom-property tokens (`--bg-canvas`, `--bg-surface`, `--ink-primary`, `--accent`, `--hairline`) supporting **Night Obsidian** and **Day Limestone Gallery** with zero `!important` utility hacks.
- **Procedural 3D PBR WebGL Centerpiece:** Closed-manifold extruded & beveled 3D `E` ribbon sculpture shaded with `THREE.MeshPhysicalMaterial` + procedural `RoomEnvironment` studio reflections + GPU GLSL infinite-depth starfield, dynamically morphing to match active client brand worlds.
- **Chameleon Brand-World Showcase:** Live visual-world metamorphosis across active production clients (`twinsled.com.tr`, `tugonxgaming.com`) and R&D interactive prototypes (`Chetrefyl Coffee`, `Business System`).
- **Single-Source Static Prerendering & Real `HTTP 404`:** `scripts/prerender.mjs` reads `src/data/seoPages.json` to emit static HTML + JSON-LD for `/`, 4 dedicated service routes, and a genuine `dist/404.html` (`noindex, follow`).
- **Hardened Serverless APIs:** Origin-restricted, IP rate-limited `/api/chat` (Groq LLM with self-healing model fallback) and `/api/contact` (honeypot + Resend email / Telegram / webhook delivery) protected by strict `Content-Security-Policy` and `Permissions-Policy`.

## Commands
```bash
npm run dev        # Start local Vite dev server
npm run typecheck  # Strict TypeScript check (tsc -b)
npm run build      # Typecheck + Vite Rolldown bundle + Static SEO Prerender
npm run preview    # Preview production dist/ locally
```

# Documentación Técnica del Proyecto Anker

## Índice
1. Visión General
2. Stack Tecnológico
3. Estructura de Carpetas
4. Flujo de Datos y Arquitectura Lógica
5. Configuración y Build
6. Autenticación y Autorización (Supabase)
7. CMS y Contenido Dinámico (Sanity)
8. Acciones del Servidor (Server Actions) y Patrones de Servicios
9. Componentes UI y Principios de Diseño
10. Estilos, Theming y Diseño Responsivo
11. Manejo de Formularios, Validación y Emails
12. Carga de Datos Masivos (Excel / Importaciones)
13. Gestión de Estados y Renderizado (SSR / RSC / Client Components)
14. Utilidades y Helpers Clave
15. Seguridad y Buenas Prácticas
16. Observaciones de Calidad / Oportunidades de Mejora
17. Próximos Pasos Recomendados

---

## 1. Visión General
Aplicación web logística construida sobre Next.js 15 (App Router) que integra:
- Portal corporativo (landing, blog, páginas informativas multilingüe).
- Dashboard autenticado con módulos (financiera, comercial, pricing, seguimiento, formularios, carga, transshipment, itinerarios, destination charges, etc.).
- Backend ligero mediante Server Actions + Supabase (auth, base de datos Postgres, RLS) y Sanity como CMS para contenidos (blog, banners, rutas marítimas, eventos).
- Envío de correos transaccionales vía Resend.
- Carga masiva y normalización de datos operativos (load plans, transshipment rates, destination charges, itinerarios, formularios comerciales y cotizaciones).

## 2. Stack Tecnológico
- Framework: Next.js 15.2.4 (App Router, React 19, RSC, Edge middleware parcial).
- Lenguaje: TypeScript estricto (`strict: true`).
- UI: Tailwind CSS + utilidades (clsx, tailwind-merge) + Radix UI (component primitives) + Framer Motion (animaciones) + Three / drei (efectos 3D puntuales) + Lucide icons.
- Formularios: `react-hook-form` + `zod` (zod se incluye, aunque no se observa validación centralizada todavía en acciones analizadas).
- Autenticación / Datos: Supabase (`@supabase/ssr` + `supabase-js`).
- CMS: Sanity v3 (`sanity`, `next-sanity`, `groq`).
- Email: Resend.
- Visualización / Gráficas: Recharts.
- Procesamiento archivos: ExcelJS, fast-xml-parser, puppeteer (posibles exportaciones / scraping / generación PDF o capturas en futuro), chromium lambda (`@sparticuz/chromium`).
- Otros: uuid, swiper, react-intersection-observer, google maps (`@react-google-maps/api`).

## 3. Estructura de Carpetas (Resumen Curado)
```
anker/
	app/                 # Rutas (landing + dashboard + páginas temáticas + estudio Sanity)
		actions/           # Server Actions (capa de servicios backend)
		...módulos
		studio/            # Embebido Sanity Studio (/studio)
	components/          # Componentes UI y dominios (dashboard_components, pricing, roles, etc.)
	lib/                 # Datos estáticos y helpers de alto nivel (ej: landing-data)
	utils/               # Utilidades generales y supabase (client/server/middleware)
	sanity/              # Configuración y schemas CMS
	public/              # Assets estáticos
	supabase/            # Migraciones / SQL (no leído en detalle aquí, pero destinado a infra DB)
	middleware.ts        # Middleware Next (auth/redirects)
	tailwind.config.ts   # Config diseño y tokens
	next.config.ts       # Config imágenes remotas
```

### Convenciones Observadas
- Import alias global: `@/*` apuntando a raíz del workspace `anker`.
- Server Actions colocadas en `app/actions` (no siguen subcarpetas por dominio aún; posible refactor).
- Tipado en acciones inline; falta carpeta `/types` central para contratos transversales.
- Rutas multi-país (ej: `/mexico`, `/panama`) y servicios (`/logis-maritima`, etc.).

## 4. Flujo de Datos y Arquitectura Lógica
1. Usuario navega (público) -> páginas estáticas / SSR (landing + blog + contenido CMS).
2. Login via form -> `signInAction` llama Supabase Auth -> redirección a `/dashboard`.
3. Middleware aplica lógica: protege `/dashboard` y reenvía si ya autenticado.
4. Dashboard consume datos mediante Server Actions que internamente crean un Supabase Server Client (con cookies) y ejecutan queries / RPC / inserts / updates.
5. Formularios (cotización, lead, comercial, transshipment, load plan) -> Server Action -> Supabase + (opcional) envío de email via Resend.
6. Contenido editorial (posts, banners, rutas) -> Sanity Studio -> consumo probable mediante componentes o consultas GROQ (no listadas en esta lectura, pero estructuras presentes).
7. Imagen / assets: Config de dominios remotos en `next.config.ts` para optimización Next Images.

Patrón principal: Thin controller (componentes) + Server Action para IO. No existe capa de repositorio separada ni DTOs formales.

## 5. Configuración y Build
- Scripts: `dev (turbopack)`, `build`, `start`, `lint`.
- Node 22.14.0 especificado (consistencia en deploy). Verifica soporte en hosting (Vercel soporta LTS, revisar si 22 es admitido en entorno actual a largo plazo).
- ESLint: hereda `next/core-web-vitals` y `next/typescript` (Flat Config). No hay reglas personalizadas explícitas.
- Tailwind: amplio scope (incluye `*.{js,ts,jsx,tsx,mdx}`) — puede impactar performance de JIT si el proyecto crece; sugerir reducir.

## 6. Autenticación y Autorización (Supabase)
### Autenticación
- Login/Reset/SignOut mediante `auth.ts` usando `supabase.auth.signInWithPassword`, `resetPasswordForEmail`, `updateUser`.
- Recuperación de session en Server Components vía `createClient()` (server) y en middleware para proteger rutas.

### Middleware
- Redirige usuarios no autenticados de `/dashboard*` a `/`.
- Redirige autenticados alejando de `/login` y `/` hacia `/dashboard`.
- Regla específica: si user tiene `client_name` se bloquea acceso a ciertas subrutas de dashboard (rol / segmentación básica).

### Autorización / Roles
- Procedimientos almacenados: `get_modules_by_user_id`, `get_user_and_permissions` (llamados vía RPC) — lógica de permisos delegada al backend (Postgres + Supabase RLS presumible).
- Falta un wrapper de autorización reutilizable (ej: `requireRole('admin')`).

### Admin Privileges
- `user.ts` emplea service role key para `updateUserById` / `deleteUser` (importante restringir este archivo a ejecución server-only y no exponer la key).

## 7. CMS y Contenido Dinámico (Sanity)
- Schemas: `post`, `category`, `author`, `promotionalBanner`, `maritimeRoute`, `newsEvent`.
- Banners promocionales: campos `active`, `startDate`, `endDate`, `displayFrequency`, `language` => posibilita rotación temporal y segmentación lingüística.
- Rutas marítimas: control de frecuencia, estado, orden, bandera `active` para dashboard.
- Studio montado en `/studio` (client config). API version configurable por env.
- Recomendación: Definir queries GROQ centralizadas (ej: `sanity/lib/queries.ts`) y un cliente helper para caching revalidado.

## 8. Acciones del Servidor (Server Actions) y Patrones
Se utilizan como capa de servicio. Principales dominios:
- Auth: sesiones, reset password.
- Clientes/Roles: creación de usuario, asociación a clientes (odoo/gama), obtención de permisos, roles.
- Formularios Marketing / Leads: `submitContactForm`, `submitCommercialForm`, `visor_formulario` (consultas dashboard).
- Cotizaciones: CRUD básico (insert + select + status update) en tabla `quote`.
- Itinerarios: inserción y listado.
- Load Plans / Transshipment Rates / Destination Charges: Cargas masivas -> normalización -> inserción.
- Shipping Quote (email only): genera correo con datos básicos al equipo y opcionalmente al solicitante.

### Observaciones Técnicas
- Errores a veces retornan strings genéricas; sugerir un estándar `{ success, data, error: { code, message } }`.
- Falta validación robusta (zod) antes de interactuar con Supabase en varias acciones.
- Mapping camelCase <-> snake_case manual repetido (posible helper utilitario).
- Logging abundante en producción (console.log en acciones); conviene introducir logger con niveles.

## 9. Componentes UI y Principios de Diseño
- Header: menú multinivel con framer-motion + soporte multi-idioma + responsive + canvas 3D decorativo (Three Fiber) + toggle idioma.
- Footer: contenido dinámico por idioma. Íconos Lucide + animaciones sutiles.
- HeroSection: efectos parallax (useScroll), stats, CTA a WhatsApp.
- CountrySelector: autocompletado, búsqueda, fallback “Other”, modo dark/light.
- Patrones: uso de `use client` en componentes interactivos, mientras páginas raíz pueden permanecer server para rendimiento.
- Oportunidad: Centralizar tokens (colores ya en Tailwind) + system de componentes (carpeta `ui/` sugiere adopción de shadcn/ui).

## 10. Estilos, Theming y Diseño Responsivo
- Tailwind con extensión de colores derivados de CSS custom properties (`--background`, etc.) y paleta `anker`.
- Animaciones definidas: scroll marquee, accordion.
- Tipografía: Montserrat (variable) importado en root layout y aplicado a body via variable CSS.
- Modo oscuro: `darkMode: ['class']` — no se ve toggle implementado en la lectura (posible integración con `next-themes` pendiente).

## 11. Manejo de Formularios, Validación y Emails
- Formularios complejos: Comercial (`formulario.ts`), Cotización, Contacto, Shipping Quote.
- Emails: Resend (envío HTML manual). Validación de formato email simple (regex) en algunos casos.
- Mapas de responsables (insideSalesMap, commercialMap) hardcodeados — deberían externalizarse (tabla configuración) para mantenimiento.
- Recomendación: usar zod schemas compartidos client/server para validación consistente y tipado inferido.

## 12. Carga de Datos Masivos
- Acciones `createLoadPlans`, `createTransshipmentRates`: transforman arrays tipados a snake_case para insertar.
- Gestión de errores detallada (log de `error.details`, `hint` de Supabase) útil para diagnósticos.
- Sugerencia: pipeline (parse -> validate -> transform -> persist) con reporting de filas inválidas.
- ExcelJS incluido: presumible parsing previo en componentes no revisados aquí.

## 13. Gestión de Estados y Renderizado
- Predominio de Server Components en páginas base; componentes interactivos marcados con `"use client"`.
- Server Actions retornan datos; no se evidencia cache manual o `revalidateTag` (mejora posible para coherencia de datos tras mutaciones).
- Middleware Edge para gating (rápido para auth) — considerar mover reglas de roles avanzadas a server actions + RLS para consistencia.

## 14. Utilidades y Helpers Clave
- `utils/supabase/{client,server,middleware}.ts`: adaptación SSR y control de cookies.
- `lib/utils.ts` (no analizado en detalle aquí) presumiblemente incluye helpers genéricos (`encodedRedirect`).
- `utils/cn.ts`: típicamente combinación de clases (clsx + tailwind-merge pattern) — no se leyó pero convención estándar.

## 15. Seguridad y Buenas Prácticas
| Área | Estado Actual | Riesgo | Recomendación |
|------|---------------|--------|---------------|
| Service Role Key en server action (`user.ts`) | Correcto si nunca se importa en client | Exfiltración si mala importación | Aislar en carpeta `server-only` y crear barrel restrictivo |
| Validación input | Parcial / mínima | Inyección / datos corruptos | Implementar zod en todas las acciones |
| Logging sensible | Prints amplios | Exponer datos en logs | Sustituir por logger con sanitización |
| Mapeos hardcode (emails) | Listas en código | Mantenimiento difícil | Persistir en tabla configurable |
| Rate limiting | Ausente | Abuso de formularios | Middleware con token bucket / vercel edge config |
| RLS | Asumido activo | Fuga si mal configurado | Documentar políticas y revisar test de acceso |

## 16. Observaciones de Calidad / Oportunidades
- Consolidar tipos en `/types` y reutilizar en acciones + componentes.
- Crear `@/services` para separar IO de lógica de transformación.
- Añadir pruebas unitarias (zod schemas, mapping) y e2e (Playwright) para rutas críticas.
- Reducir superficie Tailwind `content` (wildcard global es costoso).
- Implementar internacionalización sistemática (next-intl / i18n routing) en lugar de condicionales manuales.
- Cache GROQ + Suspense para contenido estático.
- Accesibilidad: revisar roles aria en menús desplegables y foco teclado.
- Observabilidad: añadir Sentry / OpenTelemetry para errores en producción.

## 17. Próximos Pasos Recomendados
1. Validación formal: Introducir zod para cada Server Action (schema + parse + safe error shaping).
2. Refactor servicios: mover lógica DB a `/services` y dejar acciones como adaptadores.
3. Internacionalización: adoptar configuración nativa (app router i18n) y extraer textos a diccionarios.
4. Testing: configurar Jest + Vitest (RSC friendly) + Playwright para flujos de login y creación de registros.
5. Seguridad adicional: rate limiting en formularios públicos + captcha server-side (recaptcha ya está como dependencia, revisar integración real).
6. Optimización imágenes: utilizar `next/image` consistentemente y placeholder blur en logos remotos recurrentes.
7. Config dinámica de responsables: tabla `responsibles` en Supabase + cache corto.
8. Monitoreo: integrar Sentry y métricas (Web Vitals + API timings) para dashboard.
9. Documentar migraciones DB: README en `/supabase/migrations` con orden de aplicación y propósito.
10. Pipeline de importación: componente genérico (upload -> parse -> validate -> preview -> commit).

---
### Glosario Rápido
- Server Action: Función async exportada con interacción directa DB/IO ejecutada en server al invocarla desde componentes/formularios.
- RLS: Row Level Security – políticas de acceso a filas en Postgres gestionadas por Supabase.
- GROQ: Lenguaje de consultas de Sanity para documentos.

### Estado de Cobertura de Esta Documentación
Se cubrieron archivos clave de configuración, acciones y componentes representativos. No se leyeron todos los componentes de dominio (ej: `pricing/`, `seguimiento/`) ni todas las migraciones SQL, por lo que se sugiere continuar extendiendo este documento conforme se profundice en esos módulos.

---
Documento generado automáticamente (revisión humana recomendada antes de distribución interna).

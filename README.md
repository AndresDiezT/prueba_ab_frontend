# AB Comercial Frontend

Frontend para la prueba tecnica full stack de AB Comercial. Implementa home basado en Figma, autenticacion JWT, rutas protegidas, roles `admin` y `viewer`, y CRUD visual de vehiculos consumiendo la API del backend.

## Stack

- Next.js con App Router
- React
- TypeScript
- Tailwind CSS
- Axios
- Framer Motion
- Lucide React
- Vitest + Testing Library

## Funcionalidad principal

- Home publico con links requeridos por la prueba.
- Login y registro de usuarios `viewer`.
- Redireccion al dashboard despues de login o registro.
- Persistencia de token JWT en `localStorage`.
- Interceptor HTTP para adjuntar `Authorization: Bearer <token>`.
- Manejo de expiracion de sesion ante respuestas `401`.
- Ruta protegida para dashboard.
- Renderizado condicional por rol:
  - `viewer`: solo lectura.
  - `admin`: crear, editar y eliminar vehiculos.
- CRUD de vehiculos con animaciones.
- Skeleton loading.
- Modal de confirmacion de eliminacion.
- Validaciones de formulario y limites de caracteres alineados con backend.
- Tests de utilidades, auth, cliente API y componentes principales.

## Variables de entorno

Copia `.env.example` a `.env.local` y ajusta los valores:

```bash
copy .env.example .env.local
```

Variables disponibles:

| Variable | Descripcion |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | URL base del backend incluyendo `/api/v1`. |

Ejemplo local:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

> Las variables `NEXT_PUBLIC_*` quedan incluidas en el bundle del navegador. No deben contener secretos.

Los links publicos del home (`Monitoring Innovation`, `GPS Control`, repositorio frontend y repositorio backend) se centralizan en `src/lib/config.ts`.

## Instalacion local

```bash
cd frontend
npm install
npm run dev
```

La aplicacion queda disponible en:

```text
http://localhost:3000
```

## Credenciales demo

Estas credenciales vienen del seed del backend:

```text
admin / Admin12345
viewer / Viewer12345
```

El rol `viewer` puede consultar vehiculos. El rol `admin` puede consultar, crear, editar y eliminar.

## Rutas

```text
/          Home publico
/login     Login, registro y recuperacion visual
/dashboard Tabla protegida de vehiculos
```

## Backend

Configura `NEXT_PUBLIC_API_URL` apuntando al backend local o desplegado:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

El backend debe exponer:

```text
POST   /api/v1/auth/login
POST   /api/v1/auth/register
GET    /api/v1/vehicles
POST   /api/v1/vehicles
PATCH  /api/v1/vehicles/{vehicle_id}
DELETE /api/v1/vehicles/{vehicle_id}
```

## Scripts

```bash
npm run dev        # desarrollo local
npm run lint       # revision estatica
npm run test       # tests automatizados
npm run test:watch # tests en modo watch
npm run build      # build de produccion
npm run start      # sirve el build de Next
```

## Tests

La suite usa Vitest con Testing Library.

```bash
npm run test
```

Actualmente cubre:

- Token helpers.
- Normalizacion de errores de API.
- Validacion de registro.
- Interceptor de Axios.
- Tabla de vehiculos y permisos por rol.
- Formulario de vehiculos.
- Modal de eliminacion.

## Despliegue

- Frontend: Vercel o Netlify.
- Backend: Render.
- Repositorios publicos.

Variables necesarias en la plataforma:

```text
NEXT_PUBLIC_API_URL
```

## Docker opcional

El `Dockerfile` construye y ejecuta la app con Node y Next:

```bash
docker build ^
  --build-arg NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1 ^
  -t ab-comercial-frontend .

docker run --rm -p 3000:3000 ab-comercial-frontend
```

La aplicacion completa tambien puede levantarse con Docker Compose desde un repositorio opcional que orquesta frontend y backend juntos.

# github-actions-lab

API REST sencilla de calculadora hecha en Node.js + Express. Este proyecto lo uso como
laboratorio para practicar GitHub Actions y CI/CD durante el curso de Ingeniería de
Software 2.

## Cómo ejecutar

Necesitas tener Node.js 20 o superior instalado.

```bash
npm install      # instala las dependencias
npm test         # corre los tests con Jest
npm run lint     # revisa el código con ESLint
npm start        # arranca el servidor en http://localhost:3000
```

Endpoints disponibles:

- `GET /` — mensaje de bienvenida
- `GET /sumar/:a/:b`
- `GET /restar/:a/:b`
- `GET /multiplicar/:a/:b`

## CI/CD

![CI](https://github.com/AngelDavidRuizB/github-actions-lab/actions/workflows/ci.yml/badge.svg)

El proyecto usa GitHub Actions para integración continua. En cada push a `main`
o `develop`, y en cada pull request a `main`, se ejecutan:

- ESLint (`npm run lint`)
- Tests con Jest (`npm test`)

Si alguno falla, el workflow falla y el badge de arriba se pone en rojo.

### Matrix de compatibilidad

Además del workflow básico hay un `CI Matrix` que corre los tests en varias
combinaciones de Node (18, 20, 22) y sistema operativo (Ubuntu, Windows),
para asegurarnos de que el código funciona en distintos entornos. Está
configurado con `fail-fast: false` para ver todos los fallos, no solo el
primero.

### Build y artifacts

Hay un workflow `Build` que corre en cada push a `main`. Tiene dos jobs:

1. `build`: ejecuta `npm run build` (script en `scripts/build.js`), que copia
   `src/` a `dist/` y genera un `manifest.json` con la versión, timestamp y
   lista de archivos. El contenido de `dist/` se sube como artifact
   `app-build` con retención de 7 días.
2. `verify`: depende de `build`, descarga el artifact y comprueba que los
   archivos esperados están ahí. Es el lugar donde más adelante encajaría
   un paso de despliegue real.

## Despliegue

Cada push a `main` ejecuta el workflow `Deploy`, que primero corre el
pipeline de tests como "gate" y, si pasa, dispara un deploy en Render
llamando a la API. Tras el deploy se hace un health check contra la URL
pública.

URL de la app desplegada (staging):
<https://github-actions-lab-staging.onrender.com>

Para que el workflow funcione hay que configurar dos secrets en
**GitHub → Settings → Secrets and variables → Actions**:

- `RENDER_API_KEY` — token de la API de Render.
- `RENDER_SERVICE_ID` — id del servicio en Render que queremos desplegar.

Los secrets nunca van al repo: GitHub los inyecta como variables al
runner solo durante la ejecución del job.

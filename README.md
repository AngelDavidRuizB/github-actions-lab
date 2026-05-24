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

El despliegue lo maneja el workflow `Deploy Environments`, que separa
staging y producción usando los environments de GitHub:

- **Push a `develop`** → deploy automático a **staging**.
- **Push (o merge) a `main`** → deploy a **producción** con aprobación
  manual. El job se queda en espera hasta que un reviewer autorice en
  la pestaña *Actions*.

URLs:

- Staging:    <https://github-actions-lab-staging.onrender.com>
- Producción: <https://github-actions-lab-prod.onrender.com>

### Configuración de secrets

Los reviewers y secrets se configuran en
**GitHub → Settings → Environments**:

1. Crear los environments `staging` y `production`.
2. En `production`, marcar "Required reviewers" y agregar a los
   responsables.
3. En cada environment, definir sus propios secrets:
   - `RENDER_API_KEY`
   - `RENDER_SERVICE_ID` (apuntando al servicio de Render correspondiente)

Definirlos por environment (y no a nivel de repositorio) permite que
staging y producción apunten a servicios distintos sin pisarse.

## Calidad y seguridad

El workflow `Quality` agrupa varias herramientas que se ejecutan en
push/PR a `main` y todos los lunes a las 9 UTC:

- **Cobertura**: `jest --coverage` + subida a [Codecov] vía
  `codecov/codecov-action`. Necesita el secret `CODECOV_TOKEN`.
- **Auditoría de dependencias**: `npm audit --audit-level=high` y
  `npm outdated`. Es informativo (no bloquea el pipeline).
- **Análisis estático**: CodeQL para JavaScript. Los hallazgos aparecen
  en la pestaña *Security* del repo.

Adicionalmente, **Dependabot** abre PRs semanales con actualizaciones
de dependencias npm y de las acciones de GitHub usadas en los
workflows (config en `.github/dependabot.yml`).

[Codecov]: https://about.codecov.io/

## Arquitectura del CI/CD

A medida que fuimos sumando workflows, se hizo claro que varios
repetían los mismos pasos de setup. La versión final usa dos
mecanismos de reutilización:

### Workflow reutilizable (`reusable-ci.yml`)

Es un workflow que se invoca con `uses:` desde otros workflows. Lo
hace reutilizable el evento `workflow_call`, distinto de
`workflow_dispatch` (que sirve para disparar manualmente). Acepta
inputs (`node-version`, `run-lint`, `run-coverage`) y secrets
(`CODECOV_TOKEN`), así una sola definición sirve para varios
contextos.

### Composite action (`actions/setup-and-install`)

Encapsula los pasos "setup Node con caché + `npm ci` + imprimir
versiones" en una sola acción local reutilizable. Es más granular que
un workflow reutilizable: vive dentro de un job y reemplaza varios
steps. Como es composite, cada `run` necesita `shell: bash` explícito.

### Flujo completo

```
push a develop → Pipeline → CI (reusable) → Deploy Staging (automático)
push a main    → Pipeline → CI (reusable) → Deploy Producción (aprobación manual)
PR a main      → Pipeline → CI (reusable) → Solo validación, sin deploy
```

El workflow orquestador es `main-pipeline.yml`. Los workflows previos
(`ci.yml`, `ci-matrix.yml`, `build-artifacts.yml`, `deploy-envs.yml`,
`quality.yml`) siguen activos y cubren escenarios específicos
(matrix, artifacts, calidad/seguridad).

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

const express = require('express');
const { sumar, restar, multiplicar, dividir } = require('./math');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de calculadora — laboratorio de GitHub Actions',
    endpoints: ['/sumar/:a/:b', '/restar/:a/:b', '/multiplicar/:a/:b', '/dividir/:a/:b']
  });
});

// Los parámetros llegan como string, los convertimos a número antes de operar.
app.get('/sumar/:a/:b', (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  res.json({ operacion: 'sumar', resultado: sumar(a, b) });
});

app.get('/restar/:a/:b', (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  res.json({ operacion: 'restar', resultado: restar(a, b) });
});

app.get('/multiplicar/:a/:b', (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  res.json({ operacion: 'multiplicar', resultado: multiplicar(a, b) });
});

app.get('/dividir/:a/:b', (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  try {
    res.json({ operacion: 'dividir', resultado: dividir(a, b) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Solo arrancamos el servidor si este archivo se ejecuta directamente,
// así podemos importar `app` desde los tests sin levantar el puerto.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
  });
}

module.exports = app;

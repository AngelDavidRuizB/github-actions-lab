const request = require('supertest');
const app = require('../src/app');

describe('endpoints HTTP', () => {
  test('GET / responde 200 con mensaje de bienvenida', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body.mensaje).toBeDefined();
  });

  test('GET /sumar/2/3 devuelve 5', async () => {
    const res = await request(app).get('/sumar/2/3');
    expect(res.status).toBe(200);
    expect(res.body.resultado).toBe(5);
  });

  test('GET /dividir/10/0 devuelve 400', async () => {
    const res = await request(app).get('/dividir/10/0');
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});

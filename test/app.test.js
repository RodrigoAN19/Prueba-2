const request = require('supertest');
const app = require('../app');

describe('GET /', () => {
  it('deberia retornar estado del pedido', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('EN CAMINO');
  });
});

const request = require('supertest');
const app = require('../src/index'); 

describe('POST /chuva', () => {
    
    it('retorna 200 e mensagem de sucesso para nivelChuva = 50', async () => {
        const res = await request(app)
            .post('/chuva')
            .send({ bairro: 'pirambu', nivelChuva: 50 });

        expect(res.statusCode).toBe(200);
        expect(res.body.mensagem).toBe(' Nível de chuva no bairro pirambu registrado com sucesso.');
    });

    it('retorna 200 e mensagem de ALERTA para nivelChuva = 90', async () => {
        const res = await request(app)
            .post('/chuva')
            .send({ bairro: 'praia-do-futuro', nivelChuva: 90 });

        expect(res.statusCode).toBe(200);
        expect(res.body.mensagem).toBe('Alerta de possível alagamento em praia-do-futuro!');
    });

    it('retorna 400 se faltar o campo nivelChuva', async () => {
        const res = await request(app)
            .post('/chuva')
            .send({ bairro: 'centro' }); 

        expect(res.statusCode).toBe(400);
        expect(res.body.error).toBe('Bairro e nível de chuva são obrigatórios.');
    });

    it('retorna 400 se faltar o campo bairro', async () => {
        const res = await request(app)
            .post('/chuva')
            .send({ nivelChuva: 30 }); 

        expect(res.statusCode).toBe(400);
        expect(res.body.error).toBe('Bairro e nível de chuva são obrigatórios.');
    });
});

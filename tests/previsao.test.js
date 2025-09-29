const request = require('supertest');
const app = require('../src/index'); 
const axios = require('axios');

jest.mock('axios');

describe('GET /previsao/:bairro', () => {

    it('retorna 200 e a previsão do tempo para um bairro mapeado', async () => {
        axios.get.mockResolvedValue({
            data: {
                hourly: {
                    precipitation: [1.2, 0.5, 0.0, 0.0, 0.0, 0.0, 0.0]
                }
            }
        });

        const res = await request(app).get('/previsao/mucuripe');
        
        expect(res.statusCode).toBe(200);
        expect(res.body.bairro).toBe('mucuripe');
        expect(res.body.dados).toEqual([1.2, 0.5, 0.0, 0.0, 0.0]); 
    });

    it('retorna 404 para bairro que não está no mapa', async () => {
        const res = await request(app).get('/previsao/aldeota');
        
        expect(res.statusCode).toBe(404);
        expect(res.body.error).toBe('Bairro não foi encontrado no sistema');
    });

    it('retorna 500 se a API externa falhar', async () => {
        axios.get.mockRejectedValue(new Error('API externa está fora'));

        const res = await request(app).get('/previsao/centro');
        
        expect(res.statusCode).toBe(500);
        expect(res.body.error).toBe('Erro ao consultar a API externa de clima');
    });
});

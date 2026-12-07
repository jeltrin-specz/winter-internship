process.env.GEMINI_API_KEY = 'jest-test-key';

const { default: app } = await import('../app.js');
const { default: request } = await import('supertest');

describe('backend API', () => {
    test('reports that the API is running', async () => {
        const response = await request(app).get('/');

        expect(response.status).toBe(200);
        expect(response.body.message).toBe('User API is running');
        expect(response.body.endpoints).toContain('/api/users');
    });

    test('serves the AI route health check', async () => {
        const response = await request(app).get('/api/ai/test');

        expect(response.status).toBe(200);
        expect(response.text).toBe('AI route is working successfully');
    });

    test('rejects a user without required student fields', async () => {
        const response = await request(app)
            .post('/api/users')
            .send({ email: 'incomplete@example.com' });

        expect(response.status).toBe(400);
        expect(response.body.error).toBeDefined();
    });
});
import { test, expect } from '@playwright/test';

test('TY-API-01 - Consultar lista de usuarios', async ({ request }) => {

    const response = await request.get(
        'https://testyard.onrender.com/api/users',
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.data).toBeInstanceOf(Array);
    expect(body.data.length).toBeGreaterThan(0);

});
test('TY-API-02 - Consultar usuario por ID', async ({ request }) => {

    const response = await request.get(
        'https://testyard.onrender.com/api/users/1',
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.data.id).toBe(1);
    expect(body.data.name).toBe('Asha Verma');

});
test('TY-API-03 - Consultar usuario inexistente', async ({ request }) => {

    const response = await request.get(
        'https://testyard.onrender.com/api/users/9999',
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            }
        }
    );

    expect(response.status()).toBe(404);

    const body = await response.json();

    expect(body.success).toBe(false);

});
test('TY-API-04 - Consultar usuarios con paginación', async ({ request }) => {

    const response = await request.get(
        'https://testyard.onrender.com/api/users?page=2',
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.data).toBeInstanceOf(Array);
    expect(body.data.length).toBeGreaterThan(0);

});
test('TY-API-05 - Consultar usuarios con límite de resultados', async ({ request }) => {

    const response = await request.get(
        'https://testyard.onrender.com/api/users?per_page=3',
        {
            headers: {
                'X-Sandbox': process.env.TESTYARD_SANDBOX_ID
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.success).toBe(true);
    expect(body.data).toBeInstanceOf(Array);
    expect(body.data.length).toBeLessThanOrEqual(3);

});
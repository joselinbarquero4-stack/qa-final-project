import { test, expect } from '@playwright/test';

//Test 1
test('TS-API-01 - Consultar lista de productos', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.data).toBeInstanceOf(Array);
    expect(body.data.length).toBeGreaterThan(0);

});

//Test 2
//Test 2
test('TS-API-02 - Consultar producto por ID', async ({ request }) => {

    // Obtener lista de productos
    const productsResponse = await request.get(
        'https://api.practicesoftwaretesting.com/products'
    );

    expect(productsResponse.status()).toBe(200);

    const productsBody = await productsResponse.json();

    // Buscar Combination Pliers y obtener su ID
    const product = productsBody.data.find(
        item => item.name === 'Combination Pliers'
    );

    expect(product).toBeTruthy();

    // Consultar el producto utilizando su ID dinámico
    const response = await request.get(
        `https://api.practicesoftwaretesting.com/products/${product.id}`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(product.id);
    expect(body.name).toBe('Combination Pliers');

});

//Test 3
test('TS-API-03 - Buscar productos por nombre', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products/search?q=pliers'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.data).toBeInstanceOf(Array);
    expect(body.data.length).toBeGreaterThan(0);

    expect(
        body.data.some(product =>
            product.name.toLowerCase().includes('pliers')
        )
    ).toBe(true);

});

//Test 4
test('TS-API-04 - Consultar lista de categorías', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/categories'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toBeInstanceOf(Array);
    expect(body.length).toBeGreaterThan(0);

    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('name');

});

//Test 5
test('TS-API-05 - Consultar lista de marcas', async ({ request }) => {

    const response = await request.get(
        'https://api.practicesoftwaretesting.com/brands'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toBeInstanceOf(Array);
    expect(body.length).toBeGreaterThan(0);

    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('name');

});
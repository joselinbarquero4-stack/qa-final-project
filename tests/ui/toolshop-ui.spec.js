import { test, expect } from '@playwright/test';
import { ToolshopPage } from '../../pages/toolshop.page.js';

// TS-UI-01 - Cargar página principal
test('TS-UI-01 - Cargar página principal de Toolshop', async ({ page }) => {

    const toolshop = new ToolshopPage(page);

    await toolshop.navigate();

    await expect(page).toHaveURL('https://practicesoftwaretesting.com/');
    await expect(page.locator('body')).toBeVisible();

});

// TS-UI-02 - Buscar productos
test('TS-UI-02 - Buscar productos', async ({ page }) => {

    const toolshop = new ToolshopPage(page);

    await toolshop.navigate();

    await expect(toolshop.searchInput).toBeVisible();

    await toolshop.searchProduct('pliers');

    await expect(page.getByText(/pliers/i).first()).toBeVisible();

});

// TS-UI-03 - Ver detalles de un producto
test('TS-UI-03 - Ver detalles de un producto', async ({ page }) => {

    const toolshop = new ToolshopPage(page);

    await toolshop.navigate();

    await expect(toolshop.searchInput).toBeVisible();

    await toolshop.searchProduct('Combination Pliers');

    await toolshop.selectProduct('Combination Pliers');

    await expect(page).toHaveURL(/\/product\//);

    await expect(
        page.getByRole('heading', { name: 'Combination Pliers' })
    ).toBeVisible();

});

// TS-UI-04 - Agregar producto al carrito
test('TS-UI-04 - Agregar producto al carrito', async ({ page }) => {

    const toolshop = new ToolshopPage(page);

    await toolshop.navigate();

    await expect(toolshop.searchInput).toBeVisible();

    await toolshop.searchProduct('Combination Pliers');

    await toolshop.selectProduct('Combination Pliers');

    await expect(toolshop.addToCartButton).toBeVisible();

    await toolshop.addToCart();

    await expect(toolshop.addToCartButton).toBeVisible();

});

// TS-UI-05 - Validar producto en el carrito
test('TS-UI-05 - Validar producto en el carrito', async ({ page }) => {

    const toolshop = new ToolshopPage(page);

    await toolshop.navigate();

    await expect(toolshop.searchInput).toBeVisible();

    await toolshop.searchProduct('Combination Pliers');

    await toolshop.selectProduct('Combination Pliers');

    await expect(toolshop.addToCartButton).toBeVisible();

    await toolshop.addToCart();

    await toolshop.openCart();

    await expect(page).toHaveURL(/checkout/);

    await toolshop.verifyCartProduct('Combination Pliers');

});
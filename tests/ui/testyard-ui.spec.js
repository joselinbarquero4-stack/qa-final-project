import { test, expect } from '@playwright/test';
import { TestYardPage } from '../../pages/testyard.page.js';

test('TY-UI-01 - Abrir página principal de TestYard', async ({ page }) => {

    const testYard = new TestYardPage(page);

    await testYard.navigate();

    await expect(page).toHaveURL('https://testyard.onrender.com/');

    await expect(page.locator('body')).toBeVisible();

});
//Test de inicio de sesión exitoso
test('TY-UI-02 - Iniciar sesión exitosamente', async ({ page }) => {

    const testYard = new TestYardPage(page);

    await testYard.navigateAuth();

    await testYard.login(
        'practice@testyard.dev',
        'SecretPass1!'
    );

    await expect(testYard.profileName).toHaveText('Practice User');

});

//Test 3 para cerrar sesion
test('TY-UI-03 - Cerrar sesión exitosamente', async ({ page }) => {
    const testYard = new TestYardPage(page);

    await testYard.navigateAuth();

    await testYard.login(
        'practice@testyard.dev',
        'SecretPass1!'
    );

    await expect(testYard.profileName).toHaveText('Practice User');

    await testYard.logout();

    await expect(testYard.loginButton).toBeVisible();
});

// Validar login con espacio vacios
test('TY-UI-04 - Validar login con campos vacíos', async ({ page }) => {
    const testYard = new TestYardPage(page);

    await testYard.navigateAuth();

    await testYard.loginButton.click();

    await expect(page.getByText('Validation failed')).toBeVisible();
    await expect(page.getByText('email: required')).toBeVisible();
});

// Validar login con contraseña incorrecta
test('TY-UI-05 - Validar login con contraseña incorrecta', async ({ page }) => {
    const testYard = new TestYardPage(page);

    await testYard.navigateAuth();

    await testYard.usernameInput.fill('practice@testyard.dev');
    await testYard.passwordInput.fill('WrongPassword123!');
    await testYard.loginButton.click();

    await expect(
        page.getByText('Incorrect email address or password')
    ).toBeVisible();
});
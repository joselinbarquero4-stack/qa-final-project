export class TestYardPage {

    constructor(page) {
        this.page = page;
        

        // Page elements
        this.usernameInput = page.getByTestId('login-email');
        this.passwordInput = page.getByTestId('login-password');
        this.loginButton = page.getByRole('button', { name: 'Log in' });
        this.profileName = page.locator('h2');
        this.logoutButton = page.getByRole('button', { name: 'Log out' });
    }

    // Navigate to homepage
    async navigate() {
        await this.page.goto('https://testyard.onrender.com/');
    }

    // Navigate to authentication page
    async navigateAuth() {
        await this.page.goto('https://testyard.onrender.com/practice/auth');
    }

    // Login action
    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async logout() {
        await this.logoutButton.click();
    }

}
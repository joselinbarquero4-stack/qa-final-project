import { expect } from '@playwright/test';
export class ToolshopPage {

    constructor(page) {
        this.page = page;

        // Page elements
        this.searchInput = page.locator('[data-test="search-query"]');
        this.searchButton = page.locator('[data-test="search-submit"]');
        this.productName = page.locator('[data-test="product-name"]');
        this.productDescription = page.locator('[data-test="product-description"]');
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.cartProductTitle = page.locator('[data-test="product-title"]');
        this.cartButton = page.locator('[data-test="nav-cart"]');
    }

    // Navigate to homepage
    async navigate() {
        await this.page.goto('https://practicesoftwaretesting.com/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await this.searchInput.waitFor({
            state: 'visible',
            timeout: 15000
        });

        console.log('URL:', this.page.url());
        console.log('TITLE:', await this.page.title());
        console.log('SEARCH INPUT COUNT:', await this.searchInput.count());
    }

    // Search products
    async searchProduct(product) {
        await this.searchInput.fill(product);
        await this.searchButton.click();
    }

    // Select a product
    async selectProduct(productName) {
        await this.page.locator('a[href*="/product/"]')
            .filter({ hasText: productName })
            .first()
            .click();
    }
    // Add product to cart
    async addToCart() {
        await this.addToCartButton.click();
    }
    // Validate product in cart
    async verifyCartProduct(productName) {
        await expect(this.cartProductTitle).toContainText(productName);
    }

    // Navigate to cart
    async openCart() {
        await this.cartButton.click();
    }

}
const { expect } = require('@playwright/test');

class LoginPage {

    constructor(page) {
        this.page = page;

        this.username = page.locator('#username');
        this.password = page.locator('#password');

        this.loginBtn = page.getByRole('button', {
            name: 'Login'
        });

        this.errorMsg = page.locator('.error-message');
    }

    async goto() {
        await this.page.goto('https://example.com/login');
    }

    async login(user, pass) {

        await this.username.fill(user);

        await this.password.fill(pass);

        await Promise.all([

            this.page.waitForResponse(
                response =>
                    response.url().includes('/api/login')
                    &&
                    response.status() === 200
            ),

            this.loginBtn.click()

        ]);
    }

    async verifyError() {

        await expect(this.errorMsg)
            .toHaveText(
                'Invalid username or password'
            );
    }

}

module.exports = LoginPage;
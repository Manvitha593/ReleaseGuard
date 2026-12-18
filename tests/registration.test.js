
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { test } = require('node:test');
const assert = require('node:assert/strict');

test('Register a new release successfully', async () => {
    let driver;

    try {
        const options = new chrome.Options();
        options.addArguments('--headless=new');
        options.addArguments('--no-sandbox');
        options.addArguments('--disable-dev-shm-usage');

        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();

        // Step 1: Open registration page
        await driver.get('http://localhost:5173/register');

        // Step 2: Wait for the form
        await driver.wait(
            until.elementLocated(By.name('applicationName')),
            10000
        );

        // Step 3: Enter application details
        await driver.findElement(By.name('applicationName'))
            .sendKeys('Selenium Test Application');

        await driver.findElement(By.name('version'))
            .sendKeys('1.0.0');

        await driver.findElement(By.name('environment'))
            .sendKeys('Development');

        await driver.findElement(By.name('healthCheckUrl'))
            .sendKeys('https://httpbin.org/status/200');

        await driver.findElement(By.name('expectedStatus'))
            .clear();

        await driver.findElement(By.name('expectedStatus'))
            .sendKeys('200');

        await driver.findElement(By.name('commitId'))
            .sendKeys('selenium001');

        await driver.findElement(By.name('releaseNotes'))
            .sendKeys('Automated Selenium registration test');

        // Step 4: Submit registration
        await driver.findElement(
            By.css('button[type="submit"]')
        ).click();

        // Step 5: Wait for navigation
        await driver.wait(
            until.urlContains('/releases'),
            15000
        );

        // Step 6: Verify registered release appears
        await driver.wait(
            until.elementLocated(
                By.xpath("//*[contains(text(),'Selenium Test Application')]")
            ),
            10000
        );

        console.log('Registration test passed!');

    } finally {
        if (driver) {
            await driver.quit();
        }
    }
});

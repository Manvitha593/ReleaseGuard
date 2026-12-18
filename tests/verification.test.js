
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const { test } = require('node:test');
const assert = require('node:assert/strict');

async function verifyRelease(expectedStatus, expectedOutcome, actualStatus) {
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

        // Open registration page
        await driver.get('http://localhost:5173/register');

        await driver.wait(
            until.elementLocated(By.name('applicationName')),
            10000
        );

        // Create a unique release for this test
        const applicationName = `Verification Test ${Date.now()}`;

        await driver.findElement(By.name('applicationName'))
            .sendKeys(applicationName);

        await driver.findElement(By.name('version'))
            .sendKeys('1.0.0');

        await driver.findElement(By.name('environment'))
            .sendKeys('Development');

        await driver.findElement(By.name('healthCheckUrl'))
            .sendKeys(`https://httpbin.org/status/${actualStatus}`);

        await driver.findElement(By.name('expectedStatus'))
            .clear();

        await driver.findElement(By.name('expectedStatus'))
            .sendKeys(String(expectedStatus));

        await driver.findElement(By.css('button[type="submit"]'))
            .click();

        // Wait for Releases page
        await driver.wait(
            until.urlContains('/releases'),
            15000
        );

        // Locate the newly registered release row
        const rowLocator = By.xpath(
            `//tr[td[contains(., "${applicationName}")]]`
        );

        const releaseRow = await driver.wait(
            until.elementLocated(rowLocator),
            15000
        );

        // Click Verify for this particular release
        await releaseRow.findElement(
            By.xpath(".//button[contains(., 'Verify')]")
        ).click();

        // Wait for the verification result
        const resultText =
            `Verification ${expectedOutcome}: HTTP ${actualStatus}`;

        await driver.wait(
            until.elementLocated(
                By.xpath(`//*[contains(text(), "${resultText}")]`)
            ),
            15000
        );

        console.log(`${expectedOutcome} verification test passed!`);

        assert.ok(
            true,
            `Expected verification outcome: ${expectedOutcome}`
        );

    } finally {
        if (driver) {
            await driver.quit();
        }
    }
}

// Test 1: Successful health check
test('Release verification should return SUCCESS', async () => {
    await verifyRelease(200, 'SUCCESS', 200);
});

// Test 2: Failed health check
test('Release verification should return FAILED', async () => {
    await verifyRelease(200, 'FAILED', 503);
});

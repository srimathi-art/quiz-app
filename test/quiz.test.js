const {Builder, By, until} = require("selenium-webdriver");

(async function quizTest() {

let driver = await new Builder().forBrowser("chrome").build();

let passed = 0;
let failed = 0;

function logResult(testName, condition) {
    if (condition) {
        console.log(`✅ PASS: ${testName}`);
        passed++;
    } else {
        console.log(`❌ FAIL: ${testName}`);
        failed++;
    }
}

try {

    // 🔹 Open Login Page
    await driver.get("http://127.0.0.1:5500/login.html");

    // 🔹 Test 1: Username field present
    let userField = await driver.findElement(By.id("username"));
    logResult("Username field present", userField !== null);

    // 🔹 Test 2: Password field present
    let passField = await driver.findElement(By.id("password"));
    logResult("Password field present", passField !== null);

    // 🔹 Test 3: Login functionality
    await userField.sendKeys("admin");
    await passField.sendKeys("1234");
    await driver.findElement(By.tagName("button")).click();

    await driver.wait(until.urlContains("index.html"), 5000);
    let currentURL = await driver.getCurrentUrl();
    logResult("Login successful redirect", currentURL.includes("index.html"));

    // 🔹 Test 4: Question loaded
    let question = await driver.findElement(By.id("question")).getText();
    logResult("Question loaded", question.length > 0);

    // 🔹 Test 5: Option selection color change
    let options = await driver.findElements(By.className("option"));
    await options[0].click();

    let className = await options[0].getAttribute("class");
    logResult("Option selection works", className.includes("selected"));

    // 🔹 Test 6: Next button works
    await driver.findElement(By.id("next-btn")).click();
    await driver.sleep(500);

    let newQuestion = await driver.findElement(By.id("question")).getText();
    logResult("Next button loads new question", newQuestion !== question);

    // 🔹 Test 7: Complete Quiz
    for(let i = 0; i < 14; i++){
        let opts = await driver.findElements(By.className("option"));
        await opts[0].click();
        await driver.findElement(By.id("next-btn")).click();
        await driver.sleep(200);
    }

    // 🔹 Test 8: Score displayed
    let score = await driver.findElement(By.id("score")).getText();
    logResult("Score displayed", score.includes("Score"));

    console.log("\n📊 TEST SUMMARY");
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);

} 
catch(err) {
    console.log("❌ ERROR:", err);
}

await driver.quit();

})();
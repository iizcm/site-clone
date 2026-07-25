const { chromium } = require("/home/ubuntu/wallet/node_modules/playwright-core");
(async () => {
  const browser = await chromium.launch({ 
    headless: true,
    executablePath: "/home/ubuntu/.cache/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-linux64/chrome-headless-shell"
  });
  const page = await browser.newPage();
  
  // Open our demo HTML file
  await page.goto("file:///tmp/site-clone-test/demo.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
  
  // Screenshot
  await page.screenshot({ path: "/tmp/site-clone-test/assets/demo-preview.png", fullPage: false });
  console.log("Demo screenshot saved");
  
  await browser.close();
})();

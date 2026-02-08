const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

async function main() {
  const browser = await puppeteer.launch({
    headless: 'new', // Headless mode
    executablePath: '/usr/bin/google-chrome-stable',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled']
  });
  
  const page = await browser.newPage();
  
  // Remove automation indicators
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
  });
  
  await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  
  // Set cookies
  await page.setCookie(
    { name: 'auth_token', value: 'e299e14b578f49564ff46ec543280dff8dc37ee5', domain: '.x.com', path: '/', secure: true, httpOnly: true },
    { name: 'ct0', value: 'b827520661ba0b6c11b5ae74d8c4f78e8d7b45a390e2b1cd5ef1f9c60b84ffe1f66ac81a9b903e4eb9fe24839df20f7d451d353cebd7defac9a21cab578c97b5cc5e4df2f9c49d77f6a7073f9b287498', domain: '.x.com', path: '/', secure: true },
    { name: 'twid', value: 'u%3D1889750058373173248', domain: '.x.com', path: '/', secure: true }
  );
  
  // Go to home first
  console.log('Going to home...');
  await page.goto('https://x.com/home', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));
  
  // Accept cookies
  const cookieBtn = await page.$('button[data-testid="confirmationSheetConfirm"]');
  if (cookieBtn) {
    await cookieBtn.click();
    console.log('Accepted cookies via confirm button');
    await new Promise(r => setTimeout(r, 1000));
  }
  
  // Try clicking all "Accept" type buttons
  const allButtons = await page.$$('button');
  for (const btn of allButtons) {
    const text = await btn.evaluate(el => el.textContent?.toLowerCase() || '');
    if (text.includes('accept')) {
      await btn.click().catch(() => {});
      console.log('Clicked accept button:', text);
      await new Promise(r => setTimeout(r, 500));
    }
  }
  
  await new Promise(r => setTimeout(r, 2000));
  
  // Find the compose textbox
  console.log('Looking for compose box...');
  const composeBox = await page.$('[data-testid="tweetTextarea_0"]');
  if (composeBox) {
    await composeBox.click();
    await new Promise(r => setTimeout(r, 500));
    await page.keyboard.type('gm ⚔️ testing from saber', { delay: 50 });
    console.log('Typed message');
  } else {
    console.log('No compose box found, clicking Post button');
    const postLink = await page.$('a[href="/compose/post"]');
    if (postLink) {
      await postLink.click();
      await new Promise(r => setTimeout(r, 2000));
      await page.keyboard.type('gm ⚔️ testing from saber', { delay: 50 });
    }
  }
  
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: '/tmp/x-before-post.png' });
  
  // Find and click Post button
  const postBtn = await page.$('[data-testid="tweetButton"], [data-testid="tweetButtonInline"]');
  if (postBtn) {
    console.log('Found Post button, clicking...');
    await postBtn.click();
  } else {
    console.log('No Post button found, trying Ctrl+Enter');
    await page.keyboard.down('Control');
    await page.keyboard.press('Enter');
    await page.keyboard.up('Control');
  }
  
  await new Promise(r => setTimeout(r, 5000));
  await page.screenshot({ path: '/tmp/x-after-post.png' });
  
  console.log('Final URL:', page.url());
  await browser.close();
}

main().catch(e => { console.error(e); process.exit(1); });

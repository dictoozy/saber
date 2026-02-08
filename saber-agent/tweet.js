const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

const message = process.argv[2] || 'gm ⚔️';

async function main() {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome-stable',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled']
  });
  
  const page = await browser.newPage();
  
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
  });
  
  await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  
  await page.setCookie(
    { name: 'auth_token', value: 'e299e14b578f49564ff46ec543280dff8dc37ee5', domain: '.x.com', path: '/', secure: true, httpOnly: true },
    { name: 'ct0', value: 'b827520661ba0b6c11b5ae74d8c4f78e8d7b45a390e2b1cd5ef1f9c60b84ffe1f66ac81a9b903e4eb9fe24839df20f7d451d353cebd7defac9a21cab578c97b5cc5e4df2f9c49d77f6a7073f9b287498', domain: '.x.com', path: '/', secure: true },
    { name: 'twid', value: 'u%3D1889750058373173248', domain: '.x.com', path: '/', secure: true }
  );
  
  console.log('Going to home...');
  await page.goto('https://x.com/home', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));
  
  // Accept cookies
  const allButtons = await page.$$('button');
  for (const btn of allButtons) {
    const text = await btn.evaluate(el => el.textContent?.toLowerCase() || '');
    if (text.includes('accept')) {
      await btn.click().catch(() => {});
      await new Promise(r => setTimeout(r, 500));
      break;
    }
  }
  await new Promise(r => setTimeout(r, 2000));
  
  // Find compose box
  const composeBox = await page.$('[data-testid="tweetTextarea_0"]');
  if (composeBox) {
    await composeBox.click();
    await new Promise(r => setTimeout(r, 500));
    await page.keyboard.type(message, { delay: 30 });
    console.log('Typed message');
  }
  
  await new Promise(r => setTimeout(r, 1000));
  
  // Click Post
  const postBtn = await page.$('[data-testid="tweetButton"], [data-testid="tweetButtonInline"]');
  if (postBtn) {
    console.log('Clicking Post...');
    await postBtn.click();
  }
  
  await new Promise(r => setTimeout(r, 5000));
  console.log('Done!');
  await browser.close();
}

main().catch(e => { console.error(e); process.exit(1); });

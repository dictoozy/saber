const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

async function main() {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: '/usr/bin/google-chrome-stable',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  // Set realistic user agent
  await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  
  // Set X cookies
  await page.setCookie(
    { name: 'auth_token', value: 'e299e14b578f49564ff46ec543280dff8dc37ee5', domain: '.x.com', path: '/', secure: true, httpOnly: true },
    { name: 'ct0', value: 'b827520661ba0b6c11b5ae74d8c4f78e8d7b45a390e2b1cd5ef1f9c60b84ffe1f66ac81a9b903e4eb9fe24839df20f7d451d353cebd7defac9a21cab578c97b5cc5e4df2f9c49d77f6a7073f9b287498', domain: '.x.com', path: '/', secure: true },
    { name: 'twid', value: 'u%3D1889750058373173248', domain: '.x.com', path: '/', secure: true }
  );
  
  // Navigate to compose
  console.log('Navigating to X...');
  await page.goto('https://x.com/compose/post', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 3000));
  
  // Accept cookies if banner appears
  try {
    const acceptBtn = await page.$('button[data-testid="xMigrationBottomBar"] span, button:has-text("Accept all cookies")');
    if (acceptBtn) {
      await acceptBtn.click();
      console.log('Accepted cookies');
      await new Promise(r => setTimeout(r, 1000));
    }
  } catch (e) {}
  
  // Click accept all cookies button by text
  try {
    const buttons = await page.$$('button');
    for (const btn of buttons) {
      const text = await btn.evaluate(el => el.textContent);
      if (text && text.includes('Accept all cookies')) {
        await btn.click();
        console.log('Clicked Accept all cookies');
        await new Promise(r => setTimeout(r, 1000));
        break;
      }
    }
  } catch (e) {}
  
  // Type test message
  console.log('Typing message...');
  await page.keyboard.type('gm ⚔️');
  await new Promise(r => setTimeout(r, 1000));
  
  // Click Post button
  try {
    const postBtn = await page.$('button[data-testid="tweetButton"], button[data-testid="tweetButtonInline"]');
    if (postBtn) {
      await postBtn.click();
      console.log('Clicked Post button');
    }
  } catch (e) {
    console.log('Trying Ctrl+Enter...');
  }
  
  // Also try Ctrl+Enter
  console.log('Posting...');
  await page.keyboard.down('Control');
  await page.keyboard.press('Enter');
  await page.keyboard.up('Control');
  
  await new Promise(r => setTimeout(r, 3000));
  
  // Screenshot for debug
  await page.screenshot({ path: '/tmp/x-post-result.png' });
  console.log('Screenshot saved to /tmp/x-post-result.png');
  
  const url = page.url();
  console.log('Final URL:', url);
  
  await browser.close();
}

main().catch(console.error);

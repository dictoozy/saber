const puppeteer = require('puppeteer-core');

async function main() {
  const browser = await puppeteer.connect({
    browserURL: 'http://127.0.0.1:18800'
  });
  
  const page = await browser.newPage();
  
  // Set X cookies
  await page.setCookie(
    { name: 'auth_token', value: 'e299e14b578f49564ff46ec543280dff8dc37ee5', domain: '.x.com', path: '/', secure: true, httpOnly: true },
    { name: 'ct0', value: 'b827520661ba0b6c11b5ae74d8c4f78e8d7b45a390e2b1cd5ef1f9c60b84ffe1f66ac81a9b903e4eb9fe24839df20f7d451d353cebd7defac9a21cab578c97b5cc5e4df2f9c49d77f6a7073f9b287498', domain: '.x.com', path: '/', secure: true },
    { name: 'twid', value: 'u%3D1889750058373173248', domain: '.x.com', path: '/', secure: true }
  );
  
  console.log('Cookies set! Navigating to X...');
  await page.goto('https://x.com/home');
  await new Promise(r => setTimeout(r, 3000));
  
  const title = await page.title();
  console.log('Page title:', title);
  
  const url = page.url();
  console.log('URL:', url);
}

main().catch(console.error);

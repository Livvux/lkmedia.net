import { expect,test } from '@playwright/test';
import { products,price } from '../../src/lib/products';
import { businessTools } from '../../src/lib/tools/business';
import { leadSource } from '../../src/lib/lead-source';

test('products and tools are discoverable, usable on phones and attributed',async({page})=>{
  const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:320,height:780});
  for(const [hub,items] of [['/produkte',products],['/tools',businessTools]] as const){
    await page.goto(hub);
    const links=await page.locator('main a').evaluateAll(as=>as.map(a=>a.getAttribute('href')));
    for(const item of items){
      const path=hub+'/'+item.slug;
      expect(links).toContain(path);
      expect(leadSource(path)).toBe(path);
      expect((await page.goto(path))?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveText(item.name);
      await expect(page.locator('[name=source]')).toHaveValue(path);
      await expect(page.locator('[name=service]')).toHaveValue(item.service);
      if('setup' in item)await expect(page.locator('.price')).toHaveText(price(item));
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),path).toBeLessThanOrEqual(320);
    }
  }
  expect(errors).toEqual([]);
});

test('briefing requires first two fields and preserves an existing note',async({page})=>{
 await page.goto('/tools/website-briefing');
 const fields=page.locator('[data-tool] textarea');
 await expect(page.locator('#transfer')).toBeDisabled();
 await fields.nth(0).fill('Schreinerei');
 await fields.nth(1).fill('Beratung buchen');
 await page.locator('[name=message]').fill('Rückruf');
 await page.locator('#transfer').click();
 await expect(page.locator('[name=message]')).toHaveValue(/Rückruf.*Schreinerei.*Beratung buchen/s);
});
test('calculator, workflow, QR and pricing respond to changes',async({page})=>{
 await page.goto('/tools/google-bewertungsrechner');
 await expect(page.locator('#business-output')).toContainText('48 weitere');
 await page.locator('[data-tool] input').last().fill('5');
 await expect(page.locator('#business-output')).toContainText('nicht erreichbar');
 await page.goto('/tools/ki-potenzialanalyse');
 await page.locator('[data-tool] select').first().selectOption('quote');
 await expect(page.locator('#business-output')).toContainText('Preisliste');
 await page.goto('/produkte/bewertungsassistent');
 await page.locator('input[type=url]').fill('https://g.page/r/example/review');
 await expect(page.locator('[data-card] a')).toHaveAttribute('href',/^data:image\/png/);
 await page.goto('/produkte/angebotsrechner');
 await page.locator('[data-demo] select').selectOption('3');
 await expect(page.locator('[data-title]')).toContainText('1.020');
 await page.locator('[data-demo] select').evaluate((select: HTMLSelectElement)=>{
   select.value='7';
   select.dispatchEvent(new Event('change',{bubbles:true}));
 });
 await expect(page.locator('[data-title]')).toContainText('1.280');
});
test('check handles invalid domains and shows structured HTML results',async({page,request})=>{
 const response=await request.post('/api/website-check',{headers:{Origin:'http://localhost:4321','Content-Type':'text/plain'},data:'localhost'});
 expect(response.status()).toBe(400);
 await page.route('**/api/website-check',route=>route.fulfill({json:{host:'lkmedia.net',ms:123,bytes:1024,wordpress:true,headings:1,images:2,missing:1}}));
 await page.goto('/tools/wordpress-check');
 await page.locator('[data-check] input').fill('lkmedia.net');
 await page.getByRole('button',{name:'Startseite prüfen'}).click();
 await expect(page.locator('[data-result]')).toContainText('WordPress-Hinweise im HTML gefunden');
 await page.getByRole('button',{name:'Ergebnis in Anfrage übernehmen'}).click();
 await expect(page.locator('[name=message]')).toHaveValue(/lkmedia.net.*WordPress-Hinweise/s);
});

test('product navigation fits the tablet header on studio and package pages',async({page})=>{
 await page.setViewportSize({width:768,height:960});
 for(const path of ['/','/handwerk']){
  await page.goto(path);
  await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('.nav-links a[href="/produkte"]')).toBeVisible();
  expect(await page.locator('.nav-links').evaluate(el=>el.clientHeight)).toBeLessThan(60);
 }
});

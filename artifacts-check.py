from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import json
Path('artifacts').mkdir(exist_ok=True)
with sync_playwright() as p:
 browser=p.chromium.launch()
 page=browser.new_page(viewport={'width':1440,'height':1000},reduced_motion='reduce')
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto('http://localhost:5173/SM-Graphics/', wait_until='domcontentloaded')
 page.wait_for_timeout(1500)
 page.screenshot(path='artifacts/desktop.png')
 assert page.locator('.service-card').count()==13
 assert page.locator('.product-card').count()==12
 page.get_by_role('button',name='View details for Sublimation Mug',exact=True).click()
 assert page.get_by_role('dialog').is_visible()
 assert page.locator('#preview-title').inner_text()=='Sublimation Mug'
 page.keyboard.press('Escape')
 assert not page.get_by_role('dialog').is_visible()
 assert page.get_by_role('button',name='View details for Sublimation Mug',exact=True).evaluate('(e)=>e===document.activeElement')
 page.get_by_role('button',name='View details for Large Format Printing',exact=True).click()
 assert page.locator('#preview-title').inner_text()=='Large Format Printing'
 page.get_by_role('button',name='Close preview').click()
 page.locator('#products').get_by_role('button',name='Apparel',exact=True).click()
 expect(page.locator('.product-card')).to_have_count(5)
 page.get_by_placeholder('e.g. mug, jersey...').fill('zzzzz')
 expect(page.get_by_text('No pieces match that search. Try another word.')).to_be_visible()
 page.get_by_placeholder('e.g. mug, jersey...').fill('')
 page.locator('#products').get_by_role('button',name='All products',exact=True).click()
 page.get_by_role('button',name='View Print with presence',exact=True).click()
 page.get_by_role('button',name='Next image',exact=True).click()
 assert page.locator('#preview-title').inner_text()=='Make your mark'
 page.keyboard.press('Escape')
 assert page.locator('a[href="tel:+919482913919"]').count()==2
 overflow=[]
 for width in [320,360,375,390,430,768,1024,1440,1920]:
  page.set_viewport_size({'width':width,'height':900})
  page.wait_for_timeout(100)
  if page.evaluate('document.documentElement.scrollWidth>innerWidth'): overflow.append(width)
 page.set_viewport_size({'width':390,'height':844})
 page.evaluate('window.scrollTo(0,0)')
 page.get_by_role('button',name='Toggle navigation').click()
 assert page.locator('#mobile-navigation').is_visible()
 page.locator('#mobile-navigation').get_by_role('link',name='Products',exact=True).click()
 assert page.get_by_role('button',name='Toggle navigation').get_attribute('aria-expanded')=='false'
 page.evaluate('window.scrollTo(0,0)')
 page.screenshot(path='artifacts/mobile.png')
 print(json.dumps({'passed':'catalogue counts, product and service dialogs, Escape, focus restoration, filters, empty search, gallery next, phone links, mobile navigation','overflowWidths':overflow,'pageErrors':errors,'imagesLoaded':page.locator('img').evaluate_all('(imgs)=>imgs.filter(i=>i.complete&&i.naturalWidth>0).length'),'imagesTotal':page.locator('img').count()}))
 browser.close()

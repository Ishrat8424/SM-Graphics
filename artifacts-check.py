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
 services_section=page.locator('#services')
 products_section=page.locator('#products')
 expect(services_section.locator('.service-card')).to_have_count(6)
 expect(products_section.locator('.product-card')).to_have_count(6)
 services_section.get_by_role('button',name='View More',exact=True).click()
 expect(services_section.locator('.service-card')).to_have_count(13)
 expect(services_section.get_by_role('button',name='View Less',exact=True)).to_have_attribute('aria-expanded','true')
 expect(products_section.locator('.product-card')).to_have_count(6)
 products_section.get_by_role('button',name='View More',exact=True).click()
 expect(products_section.locator('.product-card')).to_have_count(13)
 services_section.get_by_role('button',name='View Less',exact=True).click()
 expect(services_section.locator('.service-card')).to_have_count(6)
 expect(products_section.locator('.product-card')).to_have_count(13)
 products_section.get_by_role('button',name='View Less',exact=True).click()
 expect(products_section.locator('.product-card')).to_have_count(6)
 page.get_by_role('button',name='View details for Sublimation Mug',exact=True).click()
 assert page.get_by_role('dialog').is_visible()
 assert page.locator('#preview-title').inner_text()=='Sublimation Mug'
 page.keyboard.press('Escape')
 assert not page.get_by_role('dialog').is_visible()
 assert page.get_by_role('button',name='View details for Sublimation Mug',exact=True).evaluate('(e)=>e===document.activeElement')
 page.get_by_role('button',name='View details for Large Format Printing',exact=True).click()
 assert page.locator('#preview-title').inner_text()=='Large Format Printing'
 page.get_by_role('button',name='Close preview').click()
 page.locator('#products .filter-row').get_by_role('button',name='Apparel',exact=True).click()
 expect(page.locator('.product-card')).to_have_count(5)
 page.get_by_placeholder('e.g. mug, jersey...').fill('zzzzz')
 expect(page.get_by_text('No pieces match that search. Try another word.')).to_be_visible()
 page.get_by_placeholder('e.g. mug, jersey...').fill('')
 page.locator('#products .filter-row').get_by_role('button',name='All products',exact=True).click()
 page.get_by_role('button',name='View Stand-out signage',exact=True).click()
 page.get_by_role('button',name='Next image',exact=True).click()
 assert page.locator('#preview-title').inner_text()=='Polo apparel'
 page.keyboard.press('Escape')
 assert page.locator('a[href="tel:+919482913919"]').count()==2
 overflow=[]
 layout_checks=[]
 for width in [320,360,375,390,430,560,768,900,1024,1440,1920]:
  page.set_viewport_size({'width':width,'height':900})
  page.wait_for_timeout(350)
  if page.evaluate('document.documentElement.scrollWidth>innerWidth'): overflow.append(width)
  layout=page.evaluate('''() => ['services','products'].map((section) => {
    const grid=document.querySelector(`#${section}-grid`);
    const cards=grid.querySelectorAll(section==='services'?'.service-card':'.product-card');
    const rows=new Set(Array.from(cards,card=>Math.round(card.getBoundingClientRect().top)));
    return {section,columns:getComputedStyle(grid).gridTemplateColumns.split(' ').length,rows:rows.size};
  })''')
  layout_checks.extend([{'width':width,**item} for item in layout])
  assert all(item['columns']==3 and item['rows']==2 for item in layout), layout
 assert not overflow, overflow
 page.set_viewport_size({'width':390,'height':844})
 page.evaluate('window.scrollTo(0,0)')
 page.get_by_role('button',name='Toggle navigation').click()
 assert page.locator('#mobile-navigation').is_visible()
 page.locator('#mobile-navigation').get_by_role('link',name='Products',exact=True).click()
 assert page.get_by_role('button',name='Toggle navigation').get_attribute('aria-expanded')=='false'
 page.evaluate('window.scrollTo(0,0)')
 page.screenshot(path='artifacts/mobile.png')
 print(json.dumps({'passed':'initial catalogue counts, independent View More/View Less, product and service dialogs, Escape, focus restoration, filters, empty search, gallery next, phone links, mobile navigation and two-row responsive grids','layoutChecks':layout_checks,'overflowWidths':overflow,'pageErrors':errors,'imagesLoaded':page.locator('img').evaluate_all('(imgs)=>imgs.filter(i=>i.complete&&i.naturalWidth>0).length'),'imagesTotal':page.locator('img').count()}))
 browser.close()

from pathlib import Path
from playwright.sync_api import sync_playwright

base = 'http://127.0.0.1:5173/'
out = Path('captures/v3.1')
issues = []
with sync_playwright() as p:
    browser = p.chromium.launch()
    for theme in ['light', 'dark']:
        for width, label in [(390, 'mobile'), (1440, 'desktop')]:
            context = browser.new_context(viewport={'width': width, 'height': 900}, device_scale_factor=1)
            context.add_init_script(f"localStorage.setItem('rs-v3-theme', '{theme}')")
            page = context.new_page()
            page.on('console', lambda message: issues.append('console: ' + message.text) if message.type == 'error' else None)
            page.goto(base, wait_until='networkidle')
            page.screenshot(path=str(out / f'{label}_{theme}.png'), full_page=True)
            page.screenshot(path=str(out / f'{label}_{theme}_dobra.png'))
            if not page.get_by_text('Orientações iniciais para a pessoa presa e seus familiares.').first.is_visible(): issues.append(f'{label} {theme}: quick text hidden')
            context.close()
    context = browser.new_context(viewport={'width': 320, 'height': 800}, reduced_motion='reduce')
    page = context.new_page()
    page.goto(base, wait_until='networkidle')
    name = page.locator('#home h1')
    box = name.bounding_box()
    line = page.evaluate("getComputedStyle(document.querySelector('#home h1')).lineHeight")
    if box and box['height'] > float(line.replace('px', '')) * 1.3: issues.append('320: name wraps')
    page.keyboard.press('Tab')
    if not page.locator('.skip').evaluate('(el) => el === document.activeElement'): issues.append('skip link not first keyboard target')
    if page.locator('.btn').first.evaluate('(el) => getComputedStyle(el).transitionDuration') != '0s': issues.append('reduced motion transition remains')
    page.goto(base + 'sobre', wait_until='networkidle')
    page.get_by_role('button', name='Ampliar fotografia em plenário').click()
    if page.locator('.photo-dialog').get_attribute('open') is None: issues.append('photo dialog did not open')
    page.keyboard.press('Escape')
    if page.locator('.photo-dialog').get_attribute('open') is not None: issues.append('photo dialog did not close')
    context.close()
    browser.close()
print('issues:', issues)

from pathlib import Path
from playwright.sync_api import sync_playwright
import json

base = 'http://127.0.0.1:5173'
widths = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920]
routes = ['/', '/atuacao', '/orientacoes', '/sobre', '/contato', '/politica-de-privacidade', '/politica-de-cookies', '/termos-de-uso', '/notfound']
out = Path('captures/v3.1')
out.mkdir(parents=True, exist_ok=True)
issues = []
checks = 0

with sync_playwright() as p:
    browser = p.chromium.launch()
    for theme in ['light', 'dark']:
        for width in widths:
            context = browser.new_context(viewport={'width': width, 'height': 900}, device_scale_factor=1)
            context.add_init_script(f"localStorage.setItem('rs-v3-theme', '{theme}')")
            page = context.new_page()
            page.on('pageerror', lambda error: issues.append(f'pageerror: {error}'))
            for route in routes:
                page.goto(base + route, wait_until='networkidle' if route == '/' else 'domcontentloaded')
                page.locator('main h1').wait_for()
                result = page.evaluate('''() => ({ width: document.documentElement.scrollWidth, viewport: innerWidth, h1: document.querySelector('main h1')?.textContent, theme: document.documentElement.dataset.theme, image: document.querySelector('#home .hero-image img')?.complete })''')
                checks += 1
                if result['width'] > width + 1: issues.append(f'{theme} {width} {route}: overflow {result["width"]}')
                if result['theme'] != theme: issues.append(f'{theme} {width} {route}: theme {result["theme"]}')
                if not result['h1']: issues.append(f'{theme} {width} {route}: missing h1')
                if route == '/' and not result['image']: issues.append(f'{theme} {width}: hero image missing')
                if route == '/' and width in [390, 1440]:
                    label = 'mobile' if width == 390 else 'desktop'
                    page.screenshot(path=str(out / f'{label}_{theme}.png'), full_page=True)
                    page.screenshot(path=str(out / f'{label}_{theme}_dobra.png'))
            context.close()

    context = browser.new_context(viewport={'width': 390, 'height': 844})
    page = context.new_page()
    page.goto(base, wait_until='networkidle')
    page.get_by_role('button', name='Abrir menu').click()
    if page.locator('#menu').get_attribute('open') is None: issues.append('menu did not open')
    page.keyboard.press('Escape')
    if page.locator('#menu').get_attribute('open') is not None: issues.append('menu did not close with Escape')
    page.locator('#home .area-item summary').first.click()
    if page.locator('#home .area-item').first.get_attribute('open') is None: issues.append('area did not expand')
    page.get_by_role('button', name='Abrir menu').click()
    page.get_by_role('button', name='Aparência', exact=True).click()
    page.get_by_label('Escuro', exact=True).check()
    page.reload(wait_until='networkidle')
    if page.evaluate('document.documentElement.dataset.theme') != 'dark': issues.append('dark preference did not persist')
    page.get_by_role('button', name='Abrir menu').click()
    page.get_by_role('button', name='Aparência', exact=True).click()
    page.get_by_role('button', name='Restaurar padrão do sistema').click()
    if page.evaluate("localStorage.getItem('rs-v3-theme')") is not None: issues.append('system reset did not clear storage')
    page.goto(base + '/depoimentos', wait_until='domcontentloaded')
    page.get_by_role('heading', name='Rafael Santos', exact=True).wait_for()
    if not page.url.endswith('/sobre'): issues.append('legacy /depoimentos route did not redirect to /sobre')
    context.close()

    context = browser.new_context(viewport={'width': 390, 'height': 844}, color_scheme='dark', reduced_motion='reduce')
    page = context.new_page()
    page.goto(base, wait_until='networkidle')
    if page.evaluate('document.documentElement.dataset.theme') != 'dark': issues.append('system dark preference failed')
    if not page.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches"): issues.append('reduced motion emulation failed')
    context.close()
    browser.close()

report = {'checks': checks, 'widths': widths, 'routes': routes, 'issues': issues}
(out / 'validacao.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps(report, ensure_ascii=False, indent=2))

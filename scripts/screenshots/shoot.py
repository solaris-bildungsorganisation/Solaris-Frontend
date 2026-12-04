"""Renders every dashboard scene to PNG (1500x1911, same canvas as the Figma frames)."""
import sys, os
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath('scripts/screenshots/out')
SCENES = ['dashboard-dark','dashboard-navy','dashboard-light','profile','profile-menus','profile-company-menu',
          'profile-deactivated','profile-welcome','users','users-row-menu','verification','verification-row-menu']
only = sys.argv[1:] or SCENES
os.makedirs(f'{ROOT}/screens', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width':1500,'height':1911})
    pg.on('pageerror', lambda e: print('ERR', e))
    for s in only:
        pg.goto(f'file://{ROOT}/index.html?s={s}')
        pg.wait_for_timeout(500)
        h = pg.evaluate('document.documentElement.scrollHeight')
        pg.screenshot(path=f'{ROOT}/screens/{s}.png', full_page=True)
        print(s, 'height', h)
    b.close()

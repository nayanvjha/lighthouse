# Renders each screen to PNG at 2x. Run: cdt-python render.py <out-dir>
import asyncio, sys, pathlib
from playwright.async_api import async_playwright
HERE = pathlib.Path(__file__).parent
OUT = pathlib.Path(sys.argv[1])
SCREENS = {'agent-home': (390, 844), 'agent-welcome': (390, 844), 'admin-analytics': (1440, 900), 'admin-orders': (1440, 900)}
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch()
        for name, (w, h) in SCREENS.items():
            pg = await br.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2)
            await pg.goto((HERE / f'{name}.html').as_uri(), wait_until='networkidle')
            await pg.evaluate('document.fonts.ready')
            await pg.wait_for_timeout(300)
            await pg.screenshot(path=str(OUT / f'{name}.png'))
            await pg.close()
        await br.close()
asyncio.run(main())

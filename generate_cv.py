"""Run with Python + playwright and Chrome: python generate_cv.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'cv'


def generate(browser, lang, rank, use_ccf):
    page = browser.new_page(reduced_motion='reduce')
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith('file:') else r.abort())
    page.goto((ROOT / 'index.html').as_uri())
    page.wait_for_selector('.pub-title')
    page.select_option('#lang-toggle', lang)
    page.evaluate("(values) => { localStorage.setItem('rank', values.rank); localStorage.setItem('ccf', values.ccf ? '1' : '0'); }", {"rank": rank, "ccf": use_ccf})
    page.reload()
    page.wait_for_selector('.pub-title')
    page.emulate_media(media='print')
    page.evaluate('''async () => {
        const phone = document.querySelector('.print-phone');
        if (!phone) throw new Error('请检查 print.local.js 中的手机号码');
        const name = document.querySelector('.identity h1');
        const alt = document.createElement('small');
        alt.textContent = window.HOMEPAGE.files['data/profile.js'].name[name.textContent.trim() === '杨光' ? 'en' : 'zh'];
        name.append(alt);
        await document.querySelector('.portrait').decode();
        await document.fonts.ready;
    }''')
    page.add_style_tag(path=str(ROOT / 'assets/cv.css'))
    page.evaluate("document.documentElement.dataset.cv = 'A'")
    page.evaluate('document.fonts.ready')
    ccf = 'ccf' if use_ccf else 'no-ccf'
    path = OUT / rank / ccf / f'Guang-Yang-A-{lang}.pdf'
    path.parent.mkdir(parents=True, exist_ok=True)
    page.pdf(path=path, print_background=True, prefer_css_page_size=True, tagged=True)
    print(path.relative_to(ROOT), path.stat().st_size)
    page.close()


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        for language in ('zh', 'en'):
            for ranking in ('cas', 'jcr', 'xr'):
                for use_ccf in (True, False):
                    generate(browser, language, ranking, use_ccf)
        browser.close()

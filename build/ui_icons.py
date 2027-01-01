# -*- coding: utf-8 -*-
"""网站界面用的 Logo 和 favicon。

- 标志（2026-12-31 定稿）：L 抱着 D 和一个三角，三块刚好拼成正方形。12 × 12 格，跟随 currentColor。
- 字标是画的线条，不是字体。
- 想改图形只改这里，然后 `python build/build.py`。原稿和另外两个方案在 `_work/library-home-2027/round2/logo/`。
"""

MARK = '<path d="M0 0H3V9H12V12H0Z"/><path d="M4 0A4 4 0 0 1 4 8Z"/><path d="M12 0V8H7.5Z"/>'
WORD = '''<g fill="none" stroke="currentColor" stroke-width="1.35" stroke-miterlimit="8"><path transform="translate(1.35 1.35)" d="M0 0H3A5 5 0 0 1 3 10H0Z"/><path transform="translate(12.45 1.35)" d="M6 0H0V10H6M0 5H5.2"/><path transform="translate(21.55 1.35)" d="M6 2.4A2.5 2.4 0 0 0 3.6 0H2.6A2.5 2.5 0 0 0 2.6 5H3.6A2.5 2.5 0 0 1 3.6 10H2.5A2.5 2.4 0 0 1 0 7.6"/><path transform="translate(30.85 1.35)" d="M0 0V10"/><path transform="translate(33.95 1.35)" d="M8.6 1.6A5 5 0 1 0 9.4 5.4H5.4"/><path transform="translate(46.45 1.35)" d="M0 10V0L7.4 10V0"/><path transform="translate(61.95 1.35)" d="M0 0V10H5.4"/><path transform="translate(70.45 1.35)" d="M0 0V10"/><path transform="translate(73.55 1.35)" d="M0 5H3.8A2.5 2.5 0 0 0 3.8 0H0V10H4A2.5 2.5 0 0 0 4 5"/><path transform="translate(83.25 1.35)" d="M0 10V0H3.6A2.8 2.8 0 0 1 3.6 5.6H0M3.4 5.6L6.4 10"/><path transform="translate(92.75 1.35)" d="M0 10L4.2 0L8.4 10"/><path transform="translate(104.25 1.35)" d="M0 10V0H3.6A2.8 2.8 0 0 1 3.6 5.6H0M3.4 5.6L6.4 10"/><path transform="translate(113.75 1.35)" d="M0 0L4 5L8 0M4 5V10"/></g>'''
W, H = 185, 28


def logo():
    """标志 + 单行字标。returns (symbol_svg, width, height)"""
    body = f'<g fill="currentColor" transform="scale({H / 12:.4f})">{MARK}</g><g transform="translate(40 7.4) scale(1.14)">{WORD}</g>'
    return f'<symbol id="logo" viewBox="0 0 {W} {H}">{body}</symbol><symbol id="mark" viewBox="0 0 12 12"><g fill="currentColor">{MARK}</g></symbol>', W, H


def logo_svg(cls="logo"):
    return f'<svg class="{cls}" viewBox="0 0 {W} {H}" role="img" aria-label="Design Library"><use href="#logo"/></svg>'


def sprite():
    return (f'<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>{logo()[0]}</defs></svg>', W, H)


def favicon():
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 18 18"><path fill="#17191b" d="M-3-3h18v18H-3z"/>'
            f'<g fill="#fff">{MARK}</g></svg>')


if __name__ == "__main__":
    s, w, h = sprite()
    print(len(s), w, h)

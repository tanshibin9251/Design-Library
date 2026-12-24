# -*- coding: utf-8 -*-
"""网站界面（index.php 外壳）用的 Logo 和 favicon。界面按钮一律用文字，不用图标。

- Logo：`<symbol id="logo">`，横向锁定：左边是「D + 书架条」方块（与 favicon 同一个形状），右边是手绘字母 DESIGN LIBRARY。
  方块跟随 currentColor，D 镂空用 `var(--bg)`，书架条用橙色；字母是描边路径，不依赖任何字体。
- 想改图形只改这里，然后 `python build/build.py`。
"""


# ---- 手绘字母（线条字体，10 宽 × 14 高格；I 为 3 宽）----
GLYPH = {
    "D": ("M1 1V13H4.6C8 13 10 10.5 10 7S8 1 4.6 1Z", 10),
    "E": ("M10 1H1V13H10M1 7H8", 10),
    "S": ("M9.2 3.4C8.6 1.9 7.1 1 5.2 1 3 1 1.5 2.2 1.5 3.8 1.5 5.5 2.8 6.1 5.2 6.7 7.6 7.3 9 8 9 9.6 9 11.4 7.4 13 5 13 3 13 1.5 12.1 .9 10.5", 10),
    "I": ("M1.5 1V13", 3),
    "G": ("M9.6 3.4C8.8 2 7.3 1 5.6 1 2.9 1 1 3.5 1 7s1.9 6 4.6 6C8 13 9.6 11.4 9.6 8.4V7.8H5.8", 10),
    "N": ("M1 13V1L9 13V1", 10),
    "L": ("M1 1V13H9", 9),
    "B": ("M1 13V1H5.4C7.5 1 8.6 2.2 8.6 4S7.5 7 5.4 7H1M5.8 7C8.1 7 9.3 8.2 9.3 10S8.1 13 5.8 13H1", 10),
    "R": ("M1 13V1H5.4C7.5 1 8.7 2.2 8.7 4S7.5 7 5.4 7H1M5.4 7L9.4 13", 10),
    "A": ("M1 13L5 1l4 12M2.6 9H7.4", 10),
    "Y": ("M1 1L5 7.2 9 1M5 7.2V13", 10),
}


def _word(word, x0, tracking):
    out, x = [], x0
    for c in word:
        out.append(f'<path d="{GLYPH[c][0]}" transform="translate({x:.2f} 0)"/>')
        x += GLYPH[c][1] + tracking
    return "".join(out), x - tracking


LOGO_H = 44


def logo():
    """单行锁定：方块 + 「DESIGN」(跟随 currentColor) + 「LIBRARY」(橙色)。returns (symbol_svg, width, height)"""
    SC, TR, SP, TX = 1.5, 3.0, 9.0, 57
    w1, e1 = _word("DESIGN", 0, TR)
    w2, e2 = _word("LIBRARY", e1 + SP, TR)
    W = round(TX + (e2) * SC + 2)
    mark = ('<rect width="44" height="44" rx="11" fill="currentColor"/>'
            '<path d="M12.5 10.5h9.5a8.5 8.5 0 0 1 0 17h-9.5z" style="fill:var(--bg,#fff)"/>'
            '<rect x="12.5" y="31.2" width="19" height="4" rx="2" style="fill:var(--logo-bar,#e8590c)"/>')
    word = (f'<g transform="translate({TX} {(LOGO_H - 14 * SC) / 2:.2f}) scale({SC})" fill="none" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'
            f'<g stroke="currentColor">{w1}</g><g style="stroke:var(--logo-bar,#e8590c)">{w2}</g></g>')
    return f'<symbol id="logo" viewBox="0 0 {W} {LOGO_H}">{mark}{word}</symbol>', W, LOGO_H


def logo_svg(cls="logo"):
    _, W, H = logo()
    return f'<svg class="{cls}" viewBox="0 0 {W} {H}" role="img" aria-label="Design Library"><use href="#logo"/></svg>'


def sprite():
    lg, W, H = logo()
    return (f'<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>{lg}</defs></svg>', W, H)


def favicon():
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><rect width="44" height="44" rx="11" fill="#191919"/>'
            '<path d="M12.5 10.5h9.5a8.5 8.5 0 0 1 0 17h-9.5z" fill="#fff"/><rect x="12.5" y="31.2" width="19" height="4" rx="2" fill="#e8590c"/></svg>')


if __name__ == "__main__":
    s, W, H = sprite()
    print(len(s), W, H)

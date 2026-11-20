# -*- coding: utf-8 -*-
"""Job Atlas: add an external (hot-linked, Unsplash) photograph to each of the 24 field plates.
Idempotent. No photo binaries are stored.
Run: py -X utf8 _work/job-atlas-photo-plates.py [--apply]   (dry run without --apply)"""
import json, re, sys, html
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
T = ROOT / "library/templates/job-atlas"
U = "https://unsplash.com/photos/"

# field -> (image id, photo page slug, author, alt, original w, original h, crop)
P = {
 "Admin": ("1781268034959-8706486c22a4", "young-woman-focused-on-computer-and-documents-at-office-desk-G90H3ylKC7E", "cornerstone accounting Services", "Young woman focused on a computer and documents at an office desk", 5760, 3840, "center"),
 "HR": ("1758520144437-f068ecaf0d83", "woman-in-glasses-interviews-man-at-office-desk-pg2eJwNVpvY", "Vitaly Gariev", "Woman in glasses interviewing a man at an office desk", 3840, 2160, "center"),
 "Logistics": ("1586528116022-aeda1613c63d", "workers-walking-through-warehouse-aisle-c_4eaGRDSVU", "Adrian Sulyok", "Workers walking through a warehouse aisle", 5009, 3339, "center"),
 "Customer Service": ("1766066014237-00645c74e9c6", "a-smiling-woman-wearing-a-headset-at-a-computer-wnpf3Q5pkXA", "BaljkanN4", "Smiling woman wearing a headset at a computer", 7952, 5304, "center"),
 "Accounting & Finance": ("1626266061368-46a8f578ddd6", "person-using-calculator-at-desk-with-coffee-mug-JhevWHCbVyw", "Towfiqu barbhuiya", "Person using a calculator at a desk with a coffee mug", 6240, 4160, "center"),
 "Marketing & Advertising": ("1758691736843-90f58dce465e", "diverse-team-collaborating-on-sticky-notes-Imk2h0pyOvo", "Vitaly Gariev", "Diverse team collaborating on sticky notes", 3840, 2160, "center"),
 "Sales": ("1556740767-414a9c4860c1", "man-buying-item-in-shop-Kx3o6_m1Yv8", "Blake Wisz", "Man buying an item in a shop", 8000, 5333, "center"),
 "Real Estate": ("1781229771042-2a859f8f8022", "two-men-shaking-hands-over-a-house-model-and-keys-69K2AGQc_Yw", "Tuấn 123", "Two men shaking hands over a house model and keys", 3236, 1940, "center"),
 "Banking": ("px:18804128", "https://www.pexels.com/photo/people-exchanging-money-18804128/", "Audy of Course", "Hands exchanging US and local currency at a bank counter", 5472, 3648, "center"),
 "Beauty & Personal Care": ("1580618672591-eb180b1a973f", "hairstylist-blow-drying-client-hair-FkAZqQJTbXM", "Adam Winger", "A hairstylist using a blow dryer and round brush on a client's hair", 6016, 4016, "center"),
 "Construction & Property": ("1775880303572-791fbbb73d32", "construction-workers-in-hard-hats-near-a-building-9j0HxsTPBlk", "Adhitya Sibikumar", "Construction workers in hard hats near a building", 4470, 2981, "center"),
 "Creative Media": ("1779896412277-c4fd15c7a89c", "smiling-man-editing-video-on-multiple-computer-monitors-udRj4qXyAPs", "Sandisk", "Smiling man editing video on multiple computer monitors", 4000, 2918, "center"),
 "Education": ("1758270704021-361c165d68fd", "teacher-asking-a-question-to-students-in-a-classroom-BBetMyb5ePA", "Vitaly Gariev", "Teacher asking a question to students in a classroom", 3800, 2138, "center"),
 "Engineering": ("1778074762022-c33cc42f79ae", "two-construction-workers-review-plans-on-a-tablet-gyrKtgqMChY", "alan boyce", "Two construction workers review plans on a tablet", 5760, 3840, "center"),
 "Environmental": ("1777383266856-5507442a4ed9", "man-holding-fern-and-magnifying-glass-in-forest-u1u85ZZOQ0Y", "Manoj Poosam", "Man holding fern and magnifying glass in forest", 3192, 4434, "center"),
 "Healthcare": ("1765896387387-0538bc9f997e", "nurse-smiling-with-elderly-patient-in-room-dMhB7w99ju8", "Age Cymru", "Nurse smiling with elderly patient in room", 4961, 3508, "center"),
 "Hospitality & Tourism": ("1783943432141-0ecea1ed213b", "chefs-working-in-a-busy-professional-kitchen-preparing-food-rHjzjwxDP2g", "Yanhao Fang", "Chefs working in a busy professional kitchen preparing food", 6000, 4000, "center"),
 "Legal": ("px:7876315", "https://www.pexels.com/photo/a-couple-talking-to-a-lawyer-7876315/", "Karola G.", "A couple talking to a lawyer in an office", 6720, 4480, "center"),
 "Manufacturing": ("1598299803204-b73796f43289", "man-operating-industrial-factory-machinery-bN_aaTKfwM0", "Sam Moghadam", "A man operating industrial machinery in a factory", 6000, 4000, "center"),
 "Science": ("1614935151651-0bea6508db6b", "scientist-using-pipette-with-test-tubes-in-lab-RlOAwXt2fEA", "Julia Koblitz", "Scientist using a pipette with test tubes in a lab", 4204, 2637, "center"),
 "Social Work": ("1573497491208-6b1acb260507", "two-women-sitting-beside-table-and-talking-LQ1t-8Ms5PY", "Christina @ wocintechchat.com", "Two women sitting beside a table and talking", 5760, 3840, "center"),
 "Sports & Fitness": ("1751456357793-9f626e986113", "woman-performs-exercise-with-trainer-at-gym-cCJQzTPkoFg", "TSquared Lab", "Woman performs an exercise with a trainer at a gym", 6016, 4016, "center"),
 "Tech": ("1629904853893-c2c8981a1dc5", "people-coding-at-monitors-in-workspace-Im_cQ6hQo10", "Compagnons", "Two people working on computer code at monitors", 5184, 3456, "center"),
 "Veterinary & Animal Care": ("px:6235108", "https://www.pexels.com/photo/a-vet-checking-a-pomeranian-dog-6235108/", "Tima Miroshnichenko", "Veterinary team examining a Pomeranian dog at a clinic", 5582, 3721, "center"),
}

CSS = """
/* job-atlas photo plates */
.ja-plate[data-ja-photo]{padding-top:0;overflow:hidden}
.ja-plate .ph{position:relative;display:block;flex:none;align-self:stretch;width:calc(100% + 40px);max-width:none;margin:0 -20px;aspect-ratio:4/3;overflow:hidden;background:color-mix(in srgb,var(--mc) 14%,var(--c-surface));border-bottom:1.5px solid var(--c-primary)}
.ja-plate .ph img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.ja-plate .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,color-mix(in srgb,var(--mc) 10%,transparent) 40%,color-mix(in srgb,var(--mc) 38%,transparent));mix-blend-mode:multiply;pointer-events:none}
.ja-plate:hover .ph img{transform:scale(1.06)}
.ja-plate[data-ja-photo] .no{position:absolute;top:12px;left:14px;right:14px;z-index:2;padding:0;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.55)}
.ja-plate[data-ja-photo] .em{width:52px;height:52px;padding:12px;margin:-34px auto 0;position:relative;z-index:2;background:var(--ja-card);outline:none;box-shadow:0 0 0 4px var(--ja-card)}
.ja-plate[data-ja-photo]:hover .em{transform:none}
/* sparse shelves: a lone plate becomes a wide feature card, two plates share the row */
.ja-plates:has(>.ja-plate:only-child){grid-template-columns:1fr}
.ja-plates:has(>.ja-plate:only-child) .ja-plate[data-ja-photo]{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);grid-template-rows:1fr auto auto 1fr;align-items:center;gap:6px 0;padding:0 28px 0 0}
.ja-plates:has(>.ja-plate:only-child) .ph{grid-row:1/5;margin:0;width:100%;aspect-ratio:auto;height:clamp(260px,26vw,340px);border-bottom:0;border-right:1.5px solid var(--c-primary)}
.ja-plates:has(>.ja-plate:only-child) .ja-plate[data-ja-photo]>div:not(.no):not(.ft){text-align:center;padding:0 12px}
.ja-plates:has(>.ja-plate:only-child) .ja-plate[data-ja-photo] .zh{text-align:center}
.ja-plates:has(>.ja-plate:only-child) .ja-plate[data-ja-photo] .em{grid-column:2;grid-row:2;margin:0 auto}
.ja-plates:has(>.ja-plate:only-child) .ja-plate[data-ja-photo]>div:not(.no):not(.ft){grid-column:2;grid-row:3}
.ja-plates:has(>.ja-plate:only-child) .ja-plate[data-ja-photo] .ft{grid-column:2;grid-row:4;align-self:start;margin-top:10px}
.ja-plates:has(>.ja-plate:nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}
.ja-plates:has(>.ja-plate:nth-child(2):last-child) .ph{aspect-ratio:16/9}
@media (max-width:720px){.ja-plates:has(>.ja-plate:only-child) .ja-plate[data-ja-photo]{display:flex;padding:0 20px 18px}.ja-plates:has(>.ja-plate:only-child) .ph{width:calc(100% + 40px);margin:0 -20px;aspect-ratio:4/3;min-height:0;height:auto;border-right:0;border-bottom:1.5px solid var(--c-primary)}.ja-plates:has(>.ja-plate:nth-child(2):last-child){grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.ja-plate .ph img,.ja-plate:hover .ph img{transition:none;transform:none}}
"""


def img_url(pid, crop):
    if pid.startswith("px:"):
        n = pid[3:]
        return f"https://images.pexels.com/photos/{n}/pexels-photo-{n}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=720&h=540"
    return f"https://images.unsplash.com/photo-{pid}?auto=format&fit=crop&crop={crop}&w=720&h=540&q=78"


def src_page(slug):
    return slug if slug.startswith("http") else U + slug


def photo(field):
    pid, slug, au, alt, w, h, crop = P[field]
    url = img_url(pid, crop)
    return (f'<span class="ph"><img src="{html.escape(url, quote=True)}" alt="{html.escape(alt, quote=True)}" '
            f'width="720" height="540" loading="lazy" decoding="async" referrerpolicy="no-referrer" '
            f'onerror="this.style.display=\'none\'">%NO%</span>')


def patch_page(p, write):
    s = p.read_text(encoding="utf-8")
    count = 0

    def count_inc():
        nonlocal count
        count += 1

    def rep(m):
        nonlocal count
        tag, body = m.group(1), m.group(2)
        if "data-ja-photo" in tag:  # already patched: rebuild so image choices can change
            nm = html.unescape(re.search(r"<h3>(.*?)</h3>", body).group(1))
            if nm not in P:
                return m.group(0)
            no0 = re.search(r'<div class="no">.*?</div>', body, re.S).group(0)
            rest0 = re.sub(r'^<span class="ph">.*?</span>(?=<span class="em">)', "", body, count=1, flags=re.S)
            count_inc()
            return tag + photo(nm).replace("%NO%", no0) + rest0 + "</a>"
        name = html.unescape(re.search(r"<h3>(.*?)</h3>", body).group(1))
        if name not in P:
            return m.group(0)  # tool plates (Match me, Compare...) stay icon-only
        count += 1
        no = re.search(r'<div class="no">.*?</div>', body, re.S).group(0)
        rest = body.replace(no, "", 1)
        new_tag = tag.replace('class="ja-plate"', 'class="ja-plate" data-ja-photo', 1)
        return new_tag + photo(name).replace("%NO%", no) + rest + "</a>"

    s2 = re.sub(r'(<a class="ja-plate"[^>]*>)(.*?)</a>', rep, s, flags=re.S)
    # drop the generic stock "Work, with perspective" block added by the earlier photography pass
    s2 = re.sub(r'<section class="dl-photo-story" data-dl-photo-edition>.*?</section>', "", s2, flags=re.S)
    print(p.name, "plates patched:", count)
    if write:
        p.write_text(s2, encoding="utf-8")


def patch_footer(write):
    f = T / "footer.html"
    s = f.read_text(encoding="utf-8")
    lis = "".join('<li><a href="%s" target="_blank" rel="noopener noreferrer">%s</a> — %s (%s)</li>' % (
        html.escape(src_page(v[1]), quote=True), html.escape(v[3]), html.escape(v[2]), "Pexels" if v[0].startswith("px:") else "Unsplash")
        for v in P.values())
    block = ('<div class="wrap"><details class="dl-credits"><summary>Illustrative photography &amp; credits</summary>'
             '<p>Stock references for layout demonstration; replace before customer launch. Remote images require internet access.</p><ul>' + lis + '</ul>'
             '<a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash licence</a> · '
             '<a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer">Pexels licence</a></details></div>')
    if '<details class="dl-credits">' in s:
        s2 = re.sub(r'<div class="wrap"><details class="dl-credits">.*?</details></div>', lambda m: block, s, count=1, flags=re.S)
    else:
        i = s.rfind("</footer>")
        s2 = s[:i] + block + s[i:]
    print("footer.html:", "changed" if s2 != s else "no change")
    if write:
        f.write_text(s2, encoding="utf-8")


def main():
    write = "--apply" in sys.argv
    for pg in ("home", "browse"):
        patch_page(T / f"pages/{pg}.html", write)
    patch_footer(write)
    nav = T / "nav.html"
    s = nav.read_text(encoding="utf-8")
    if write:
        i = s.find("/* job-atlas photo plates */")
        if i >= 0:
            j = s.find("</style>", i)
            s = s[:i].rstrip() + "\n" + CSS.lstrip() + s[j:]
        else:
            s = s.replace("</style>", CSS + "</style>", 1)
        nav.write_text(s, encoding="utf-8")
    imgs = {"purpose": "Curated external stock references for template demonstrations (Unsplash and Pexels, hot-linked, no binaries stored). Replace with project-specific imagery.",
            "license_url": "https://unsplash.com/license ; https://www.pexels.com/license/", "checked_at": "2026-11-20", "images": []}
    for f, (pid, slug, au, alt, w, h, crop) in P.items():
        imgs["images"].append({"id": "field-" + re.sub(r"[^a-z]+", "-", f.lower()).strip("-"), "field": f,
                               "source": src_page(slug), "author": au, "alt": alt,
                               "url": img_url(pid, crop).split("?")[0],
                               "provider": "pexels" if pid.startswith("px:") else "unsplash",
                               "original_width": w, "original_height": h, "crop": crop})
    if write:
        (T / "images.json").write_text(json.dumps(imgs, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print("applied" if write else "dry run")


main()

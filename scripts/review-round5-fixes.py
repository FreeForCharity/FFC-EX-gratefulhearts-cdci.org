#!/usr/bin/env python3
"""Round 5 live-review fixes for the captured pages under public/ (idempotent).

Found by an axe-core + metadata audit of https://gratefulhearts-cdci.org on
2026-12-14:
  - the viewport meta blocks pinch zoom (maximum-scale=1.0, user-scalable=0);
  - the front page is titled "About | ..." because About was the WP front page;
  - no page has og:url;
  - Divi's default link blue (#2ea3f2) is 2.7:1 on white and links inside
    paragraphs are only told apart by colour (now the site's own purple,
    #890bef, about 6:1, underlined inside paragraphs);
  - the Donorbox iframe has no title and the slider arrows have no name.
Run from the repo root: python3 scripts/review-round5-fixes.py
"""
import pathlib
import re
import sys

SITE = "https://gratefulhearts-cdci.org"
PUBLIC = pathlib.Path("public")
HOME_TITLE = "Grateful Hearts Community Development Center | Powder Springs, GA"
MARK = 'id="ffc-a11y-fixes"'
SNIPPET = f"""<style {MARK}>
#main-content p a:not(.et_pb_button),#main-content li a:not(.et_pb_button),
#main-content td a,.ffc-contact-fallback a,#ffc-policy-content a,
#main-content .et_pb_code_inner a,#main-content a[href^="tel:"],
#main-content a[href^="mailto:"]{{color:#890bef!important}}
#main-content p a:not(.et_pb_button),#ffc-policy-content a,
.ffc-contact-fallback a{{text-decoration:underline}}
</style>
<script>
window.addEventListener('load',function(){{setTimeout(function(){{
document.querySelectorAll('.et-pb-arrow-prev').forEach(function(a){{a.setAttribute('aria-label','Previous slide')}});
document.querySelectorAll('.et-pb-arrow-next').forEach(function(a){{a.setAttribute('aria-label','Next slide')}});
}},500)}});
</script>
"""

VIEWPORT_RE = re.compile(r'<meta name="viewport" content="[^"]*"\s*/?>')
VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1.0" />'


HREF_RE = re.compile(r'href="((?:\.\./)*(?:[a-z0-9-]+/)*)index\.html(#[^"]*)?"')


def _clean_href(m: "re.Match[str]") -> str:
    return HREF_RE.sub(lambda h: f'href="{h.group(1) or "./"}{h.group(2) or ""}"', m.group(0))


def fix(path: pathlib.Path) -> bool:
    html = path.read_text(encoding="utf-8")
    orig = html
    rel = path.parent.relative_to(PUBLIC).as_posix()
    url = f"{SITE}/" if rel == "." else f"{SITE}/{rel}/"

    html = VIEWPORT_RE.sub(VIEWPORT, html)
    if rel == ".":
        html = re.sub(r"<title>[^<]*</title>", f"<title>{HOME_TITLE}</title>", html, count=1)
    if 'property="og:url"' not in html:
        html = html.replace("</title>", f'</title>\n<meta property="og:url" content="{url}" />', 1)
    # Replace an older copy of the block so selector changes take effect.
    html = re.sub(r"<style " + re.escape(MARK) + r">.*?</script>\n", "", html, flags=re.S)
    if MARK not in html:
        if "</head>" not in html:
            sys.exit(f"no </head> in {path}")
        html = html.replace("</head>", SNIPPET + "</head>", 1)
    html = re.sub(
        r'<iframe(?![^>]*\btitle=)([^>]*name="donorbox")',
        r'<iframe title="Donate to Grateful Hearts (Donorbox form)"\1',
        html,
    )
    # Round 10: on the custom domain, link to /donate/ rather than
    # /donate/index.html, so visitors and search engines see one URL per page.
    html = re.sub(r"<a\b[^>]*>", _clean_href, html)
    if html != orig:
        path.write_text(html, encoding="utf-8")
        return True
    return False


def main() -> None:
    pages = sorted(p for p in PUBLIC.rglob("index.html") if not re.match(r"[._]", p.relative_to(PUBLIC).parts[0]) or len(p.relative_to(PUBLIC).parts) == 1)
    changed = [str(p) for p in pages if fix(p)]
    print(f"{len(pages)} pages, {len(changed)} changed")
    for c in changed:
        print(" ", c)


if __name__ == "__main__":
    main()

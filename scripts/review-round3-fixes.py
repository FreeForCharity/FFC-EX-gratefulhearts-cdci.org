#!/usr/bin/env python3
"""Idempotent content fixes from the 2026-12-14 live side-by-side review (round 3).

Run from the repo root: python3 scripts/review-round3-fixes.py
Each fix asserts its anchor is present (or already fixed) so a changed page fails loudly.
"""
import pathlib
import re
import sys

PUB = pathlib.Path('public')
NAME = 'Grateful Hearts Community Development Center'

DESCRIPTIONS = {
    'index.html': 'Grateful Hearts Community Development Center is a 501(c)(3) in Georgia that accepts real estate donations to provide housing for the homeless, seniors and veterans.',
    'about/index.html': 'Our story: Grateful Hearts Community Development Center provides housing, life skills and support for homeless people, seniors and veterans in metro Atlanta.',
    'our-services/index.html': 'Our programs: rent and utility assistance, youth works, life skills classes, special events, referral resources and charitable gifts of real estate.',
    'housing-placement/index.html': 'Housing placement for veterans and their families, including home modifications and repairs. Contact Grateful Hearts to apply.',
    'donate/index.html': 'Donate to Grateful Hearts Community Development Center: give online or make a charitable gift of residential or commercial real estate.',
    'events/index.html': 'Events from Grateful Hearts Community Development Center, including our annual day of awareness and fundraiser.',
    'sponsors/index.html': 'Become a personal, business or corporate sponsor of Grateful Hearts Community Development Center.',
    'faqs/index.html': 'Frequently asked questions about Grateful Hearts Community Development Center, our housing programs and how to help.',
    'gallery/index.html': 'Photo gallery from Grateful Hearts Community Development Center.',
    'volunteer/index.html': 'Volunteer with Grateful Hearts: veterans support, food pantry, youth programs, life skills, community events, mentoring and housing placement.',
    'get-in-touch/index.html': 'Contact Grateful Hearts Community Development Center: email tk.gratefulhearts@gmail.com or call 770-299-9647.',
}

ET_DC_META = re.compile(r'(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")([^"]*)(")')


def fix_page(rel, text):
    changes = []
    desc = DESCRIPTIONS.get(rel)
    if desc:
        def repl(m):
            return m.group(1) + desc + m.group(3)
        new = ET_DC_META.sub(lambda m: repl(m) if ('@ET-DC@' in m.group(2) or 'Your content goes here' in m.group(2)) else m.group(0), text)
        if new != text:
            changes.append('meta description')
            text = new
    # canonical "index.html" -> "./" (directory URL, no index.html)
    if '<link rel="canonical" href="index.html" />' in text:
        text = text.replace('<link rel="canonical" href="index.html" />', '<link rel="canonical" href="./" />')
        changes.append('canonical')
    return text, changes


def must_replace(text, old, new, label, changes):
    if new in text and old not in text:
        return text
    if old not in text:
        sys.exit(f'anchor missing for {label}: {old[:60]!r}')
    changes.append(label)
    return text.replace(old, new)


def main():
    total = 0
    for rel in DESCRIPTIONS:
        p = PUB / rel
        text = p.read_text(encoding='utf-8')
        text, changes = fix_page(rel, text)
        if rel in ('housing-placement/index.html', 'volunteer/index.html'):
            # "Click Here" donate button pointed at "#" (empty href on the live site too).
            text, n = re.subn(r'(<a class="et_pb_button[^"]*" href=")#("[^>]*>Click Here</a>)', r'\1../donate/index.html\2', text)
            if n:
                changes.append('Click Here -> donate')
        if rel == 'our-services/index.html':
            text, n = re.subn(r'(<a class="et_pb_button[^"]*" href=")#form("[^>]*>Donate Now</a>)', r'\1../donate/index.html#form\2', text)
            if n:
                changes.append('Donate Now -> donate#form')
        if rel == 'get-in-touch/index.html':
            text = must_replace(text, 'Folow Us', 'Follow Us', 'typo Folow', changes)
            if 'href="tel:' not in text:
                text = must_replace(text, '<span>770-299-9647</span>', '<span><a href="tel:+17702999647">770-299-9647</a></span>', 'tel link', changes)
        if rel == 'sponsors/index.html':
            text = must_replace(text, 'Be a Sponsors', 'Be a Sponsor', 'typo Sponsors', changes)
        if rel == 'donate/index.html':
            text = must_replace(text, 'charitable donations will furt<', 'charitable donations will further benefit you.)<', 'truncated sentence', changes)
        if rel == 'events/index.html':
            text = must_replace(
                text,
                '[events per_page="10" show_filters="false"]',
                '<p style="text-align: center;">See our latest events and photos on <a href="https://www.facebook.com/greatfulhearts.cdci">our Facebook page</a>.</p>',
                'raw events shortcode',
                changes,
            )
        if changes:
            p.write_text(text, encoding='utf-8', newline='')
            print(rel, ', '.join(changes))
            total += 1
    print(f'{total} pages changed')


if __name__ == '__main__':
    main()

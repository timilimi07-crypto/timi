#!/usr/bin/env python3
"""Erzeugt alle HTML-Seiten der Casa-Momo-Demo in ../site.

Aufruf:  python3 casamomo/_build/build.py
Inhalte der Apartments stehen in apartments.json (1:1 von casamomo.at übernommen).
"""
import json
import os
from html import escape as e

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.normpath(os.path.join(HERE, '..', 'site'))
APTS = json.load(open(os.path.join(HERE, 'apartments.json'), encoding='utf-8'))
BY_SLUG = {a['slug']: a for a in APTS}

PHONE = '+43 664 1999605'
PHONE_TEL = '+436641999605'
EMAIL = 'office@casamomo.at'
INSTAGRAM = 'https://www.instagram.com/casamomo.at/'
LINKEDIN = 'https://www.linkedin.com/in/moritz-steinlechner-045a4417b/'

# Entfernungen, die auf den Karten des Originals stehen
NEARBY = {
    'garden-n1': [('University', '1.0 km'), ('LKH', '2.0 km'), ('Technical University', '100 m')],
    'loft-n1': [('LKH', '1.7 km'), ('Technical University', '250 m')],
    'loft-n2': [('LKH', '1.7 km'), ('Technical University', '250 m')],
    'loft-n3': [('LKH', '1.7 km'), ('Technical University', '250 m')],
    'urban-n1': [('University', '1.5 km'), ('LKH', '2.4 km'), ('Technical University', '600 m')],
}
PLACES = ['Main Square', 'Schlossberg', 'Mur Island', 'Stadtpark', 'Lendplatz', 'Opera', 'Jakominiplatz',
          'Kunsthaus', 'Main Station', 'Volksgarten', 'Augarten', 'University', 'Dietrichsteinplatz', 'LKH',
          'Technical University']

REVIEWS = [
    ('Jiyeon', 'jiyeon', "Moritz is such a gentle and wonderful host! The apartment is absolutely beautiful, cozy, and stylish. It was so lovely that I almost preferred staying in rather than exploring the city. The kitchenware, fridge, and other amenities were well-equipped. If I return to Graz, I will definitely choose this place again!"),
    ('Gary', 'gary', "A family of three adults and one infant stayed at Moritz's Graz apartment for 2 weeks. We were very happy with the amount of space this apartment provided. The location was within walking distance to grocery stores, restaurants and the old town area. Moritz made our stay a pleasure with his thoughtfulness and helpfulness. He was very attentive to any questions we had and provided great recommendations. We have already recommended this Graz property to others."),
    ('Abishek', 'abishek', "I had a truly wonderful experience staying at this flat. The space was clean, well-maintained, and had everything I needed during my time in Graz. The host was responsive and helpful throughout my stay. It's a great location, and I felt very comfortable here. I'd definitely recommend this place to anyone visiting Graz. Thank you for a pleasant and welcoming experience!"),
    ('Monika', 'monika', "A beautifully renovated, spacious, and airy apartment with phenomenal views; great location close to the old town, train station, and multiple grocery stores (and a number of Christmas markets!). Highly walkable. Moritz was extremely helpful, responsive, and flexible with regards to check-out. The apartment has great amenities and is suitable not only for vacation, but also for remote working, with a couple of desks set up in different locations. I want to come back to Graz just to stay in this apartment again!"),
    ('Heike', 'heike', "Moritz's apartment is fantastic! The location couldn't be better; you can leave your car in the parking space for the entire stay since everything is perfectly within walking distance. Communication with Moritz was seamless, and his recommendations were outstanding. We really enjoyed our time there. Many thanks, Moritz—we'll be back!"),
]

LOCATIONS_TEXT = ("Casa Momo apartments all sit in Graz's historic old town, steps from the sights and the city's two "
                  "favourite farmers' markets. Old-building charm, boutique comfort, and Graz at its best right outside your window.")

# --------------------------------------------------------------------------
# Icons
# --------------------------------------------------------------------------
ICONS = {
    'arrow': '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    'phone': '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z"/>',
    'mail': '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
    'area': '<path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"/>',
    'guests': '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    'parking': '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>',
    'paw': '<circle cx="5.5" cy="10" r="2"/><circle cx="9.5" cy="5.5" r="2"/><circle cx="14.5" cy="5.5" r="2"/><circle cx="18.5" cy="10" r="2"/><path d="M12 11c-3 0-6 4.5-6 7a2.5 2.5 0 0 0 3.5 2.3c1.7-.7 3.3-.7 5 0A2.5 2.5 0 0 0 18 18c0-2.5-3-7-6-7z"/>',
    'bed': '<path d="M3 19v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M6 10V6.5A1.5 1.5 0 0 1 7.5 5h9A1.5 1.5 0 0 1 18 6.5V10M3 19v2M21 19v2"/>',
    'bath': '<path d="M3 12h18v2.5a5.5 5.5 0 0 1-5.5 5.5h-7A5.5 5.5 0 0 1 3 14.5zM6 12V5.5a2.5 2.5 0 0 1 4.6-1.3M7 20l-1 2M17 20l1 2"/>',
    'leaf': '<path d="M5 21c0-9 6-15.5 15-16-1 9-7 15-15 16z"/><path d="M5 21 13 13"/>',
    'eye': '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    'kitchen': '<path d="M4 10h16v5.5a4.5 4.5 0 0 1-4.5 4.5h-7A4.5 4.5 0 0 1 4 15.5zM2 10h20M9 6.5V4M15 6.5V4M12 6V2.5"/>',
    'sparkle': '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    'washer': '<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="13.5" r="4.5"/><path d="M8 6h.01M11 6h.01"/>',
    'tv': '<rect x="2.5" y="4.5" width="19" height="12.5" rx="2"/><path d="M8 21h8M12 17v4"/>',
    'wifi': '<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
    'left': '<path d="m15 18-6-6 6-6"/>',
    'right': '<path d="m9 18 6-6-6-6"/>',
    'close': '<path d="M6 6l12 12M18 6 6 18"/>',
    'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
    'pin': '<path d="M12 21.5s-7.5-6.4-7.5-12.5a7.5 7.5 0 0 1 15 0c0 6.1-7.5 12.5-7.5 12.5z"/><circle cx="12" cy="9" r="2.6"/>',
    'instagram': '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    'linkedin': '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.2h.01M12 17v-3.8a2.5 2.5 0 0 1 5 0V17M12 10.5V17"/>',
    'calendar': '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    'expand': '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    'info': '<circle cx="12" cy="12" r="9.5"/><path d="M12 8h.01M11 12h1v5h1"/>',
    'check': '<path d="m5 12.5 4.5 4.5L19.5 7"/>',
    'x': '<path d="M7 7l10 10M17 7 7 17"/>',
    'up': '<path d="m6 15 6-6 6 6"/>',
    'pause': '<path d="M9 5v14M15 5v14"/>',
    'star': '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
}
FEATURE_ICONS = {
    'Apartment Size': 'area', 'Maximum Guests': 'guests', 'Parking': 'parking', 'Bedrooms': 'bed', 'Bed Sizes': 'bed',
    'Bathrooms': 'bath', 'Balcony/Garden': 'leaf', 'View': 'eye', 'Kitchen': 'kitchen', 'Fresh Linen': 'sparkle',
    'Washing machine': 'washer', 'TV': 'tv', 'Wi-Fi': 'wifi', 'Pets allowed': 'paw',
}


def icon(name, cls=''):
    return f'<svg class="icon {cls}" viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>'


def roll(text):
    return f'<span class="roll"><span data-text="{e(text)}">{e(text)}</span></span>'


STARS = '★★★★★'

# --------------------------------------------------------------------------
# Bausteine
# --------------------------------------------------------------------------
NAV = [('/apartments/', 'Apartments', 'apartments'), ('/about/', 'About', 'about'), ('/contact/', 'Contact', 'contact')]


def header(current):
    links = ''.join(
        f'<li><a href="{h}"{" aria-current=\"page\"" if k == current else ""}>{roll(t)}</a></li>' for h, t, k in NAV)
    mlinks = ''.join(
        f'<li><a class="mobile-menu__link" style="--i:{i}" href="{h}">{e(t)}</a></li>'
        for i, (h, t, _) in enumerate([('/', 'Home', ''), ('/apartments/', 'Apartments', ''), ('/about/', 'About', ''),
                                        ('/contact/', 'Contact', ''), ('/book/', 'Book Now', '')]))
    return f'''
<a class="skip-link" href="#main">Skip to content</a>
<div class="loader" aria-hidden="true">
  <div class="loader__logo"><span style="--i:0">CASA</span><span style="--i:1">MOMO</span></div>
  <div class="loader__line"><i></i></div>
  <div class="loader__count"><span data-loader-count>0</span> %</div>
</div>
<!-- DEMO-Hinweis: vor dem Livegang entfernen -->
<div class="demo-bar"><strong>Entwurf / Demo</strong> – unverbindlicher Vorschlag für das neue Design von Casa Momo</div>
<div class="progress" aria-hidden="true"><div class="progress__bar"></div></div>
<header class="site-header">
  <div class="wrap site-header__inner">
    <a class="logo" href="/" aria-label="Casa Momo – Home">CASA MOMO</a>
    <nav class="nav" aria-label="Main">
      <ul class="nav__links">{links}</ul>
      <a class="nav__phone" href="tel:{PHONE_TEL}">{icon('phone')}<span class="nav__phone-text">{PHONE}</span><span class="visually-hidden"> (call)</span></a>
      <a class="btn btn--small btn--header" href="/book/"><span>Book<span class="btn__label-long"> Now</span></span> {icon('arrow', 'icon--arrow')}</a>
      <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"><span data-toggle-label>Menu</span>{icon('menu')}</button>
    </nav>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <ul>{mlinks}</ul>
  <div class="mobile-menu__contact">
    <a href="tel:{PHONE_TEL}">{icon('phone')} {PHONE}</a>
    <a href="mailto:{EMAIL}">{icon('mail')} {EMAIL}</a>
    <a href="{INSTAGRAM}" target="_blank" rel="noopener">{icon('instagram')} Instagram</a>
  </div>
</div>'''


def footer():
    return f'''
<footer class="site-footer">
  <div class="wrap">
    <div class="footer__grid">
      <div class="footer__intro">
        <a class="logo" href="/">CASA MOMO</a>
        <p>Boutique Apartments in the Historic Center of Graz.</p>
        <a class="btn btn--cream" href="/book/">Book Your Stay {icon('arrow', 'icon--arrow')}</a>
      </div>
      <div class="footer__col">
        <h2><span>1</span> Menu</h2>
        <ul>
          <li><a href="/apartments/">{roll('Apartments')}</a></li>
          <li><a href="/about/">{roll('About')}</a></li>
          <li><a href="/contact/">{roll('Contact')}</a></li>
          <li><a href="/book/">{roll('Book Now')}</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h2><span>2</span> Socials</h2>
        <ul>
          <li><a href="{INSTAGRAM}" target="_blank" rel="noopener">{icon('instagram')} {roll('Instagram')}</a></li>
          <li><a href="{LINKEDIN}" target="_blank" rel="noopener">{icon('linkedin')} {roll('LinkedIn')}</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h2><span>3</span> Contact</h2>
        <ul>
          <li><a href="mailto:{EMAIL}">{icon('mail')} {roll(EMAIL)}</a></li>
          <li><a href="tel:{PHONE_TEL}">{icon('phone')} {roll(PHONE)}</a></li>
          <li><a href="https://maps.app.goo.gl/XUXToyq7AmszPGK69" target="_blank" rel="noopener">{icon('pin')} {roll('Graz, Austria')}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__word" aria-hidden="true"><span>CASA</span><span>MOMO</span></div>
    <div class="footer__bottom">
      <p style="margin:0">©<span data-year>2026</span> Casa Momo</p>
      <ul>
        <li><a href="/imprint/">Imprint</a></li>
        <li><a href="/terms/">Terms</a></li>
        <li><a href="/privacy/">Privacy</a></li>
      </ul>
      <p style="margin:0">Made with love by Timi</p>
    </div>
  </div>
</footer>
<div class="action-bar">
  <a class="btn btn--cream" href="/book/">Book Now {icon('arrow', 'icon--arrow')}</a>
  <a class="btn btn--call" href="tel:{PHONE_TEL}">{icon('phone')} Call</a>
</div>
<button class="to-top" type="button" aria-label="Back to top"><svg class="to-top__ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26"/></svg>{icon('up')}</button>'''


def page(path, title, desc, body, current='', hero=False, extra=''):
    depth_path = os.path.join(SITE, path.strip('/'), 'index.html') if path != '/404' else os.path.join(SITE, '404.html')
    html = f'''<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <!-- DEMO: Seite soll NICHT bei Google erscheinen. Vor dem Livegang entfernen! -->
  <meta name="robots" content="noindex, nofollow">
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}">
  <meta name="theme-color" content="#0e1201">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:image" content="/img/interior-boutique-n3-living-room.webp">
  <meta property="og:locale" content="en_GB">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/fraunces-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/vendor/lenis.css">
  <link rel="stylesheet" href="/css/style.css">
  <script>
    (function (d) {{
      var c = 'js';
      if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {{
        c += ' motion';
        try {{ if (!sessionStorage.getItem('casamomo-intro')) c += ' has-loader'; }} catch (e) {{}}
      }}
      d.documentElement.className = c;
    }})(document);
  </script>{extra}
</head>
<body class="{'has-hero' if hero else ''}">
{header(current)}
<main id="main">
{body}
</main>
{footer()}
<script src="/vendor/gsap.min.js" defer></script>
<script src="/vendor/ScrollTrigger.min.js" defer></script>
<script src="/vendor/lenis.min.js" defer></script>
<script src="/js/main.js" defer></script>
</body>
</html>
'''
    os.makedirs(os.path.dirname(depth_path), exist_ok=True)
    with open(depth_path, 'w', encoding='utf-8') as f:
        f.write(html)
    print('built', os.path.relpath(depth_path, SITE))


def img(src, alt, w, h, cls='', lazy=True, extra=''):
    return (f'<img src="/img/{src}" alt="{e(alt)}" width="{w}" height="{h}"'
            f'{" loading=\"lazy\"" if lazy else ""} decoding="async"{" class=\"" + cls + "\"" if cls else ""}{extra}>')


def facts(a, short=False):
    items = [f'<li>{icon("area")} {a["size"]} m²</li>',
             f'<li>{icon("guests")} {"up to " if a["guests"] > 1 and not short else ""}{a["guests"]} guest{"s" if a["guests"] > 1 else ""}</li>']
    if a['freeParking']:
        items.append(f'<li class="is-highlight">{icon("parking")} Free Parking</li>')
    if a['pets']:
        items.append(f'<li>{icon("paw")} Pets welcome</li>')
    return f'<ul class="facts">{"".join(items)}</ul>'


def apt_card(a, i=0, text=False, filterable=False):
    w, h = a['coverSize']
    data = (f' data-apt data-type="{a["type"].lower()}" data-guests="{a["guests"]}" data-parking="{int(a["freeParking"])}" '
            f'data-pets="{int(a["pets"])}"') if filterable else ''
    return f'''
<a class="apt-card" href="/apartments/{a['slug']}/" data-reveal data-tilt{data}>
  <div class="apt-card__img">{img(a['coverFile'], a['gallery'][0]['alt'] if False else _cover_alt(a), w, h)}<span class="chip apt-card__type">{e(a['type'])}</span></div>
  <div class="apt-card__body">
    <h3 class="apt-card__title">{e(a['name'])} <span class="apt-card__go">{icon('arrow')}</span></h3>
    {facts(a)}
    {f'<p class="apt-card__text">{e(a["short"])}</p>' if text else ''}
  </div>
</a>'''


COVER_ALTS = {
    'boutique-n1': 'Boutique N°1 • bed with a navy headboard, tufted cushions and a green table lamp',
    'boutique-n2': 'Boutique N°2 • living room with a rust-orange velvet sofa, a green lounge chair and a sailing ship painting',
    'boutique-n3': 'Boutique N°3 • dining table with wooden chairs and a mountain painting, seen through a doorway',
    'boutique-n4': 'Boutique N°4 • living room with a grey sofa, round side tables, a yellow rug and a still-life painting',
    'loft-n1': 'Loft N°1 • bed with linen and green velvet cushions under a skylight and an olive-green wall',
    'loft-n2': 'Loft N°2 • attic dining corner with a blue table, wire chairs and dried eucalyptus',
    'loft-n3': 'Loft N°3 • wooden bed with an olive-green throw, a mushroom lamp and an old timber beam',
    'garden-n1': 'Garden N°1 • round wooden dining table with woven chairs, a flower bouquet and a sofa',
    'urban-n1': 'Urban N°1 • living area with a brown sofa, a white arc lamp and a small dining table',
}


def _cover_alt(a):
    return COVER_ALTS[a['slug']]


def apt_grid(text=False, filterable=False):
    return '<div class="apt-grid" data-reveal-group>' + ''.join(apt_card(a, i, text, filterable) for i, a in enumerate(APTS)) + '</div>'


def reviews_section(bg='section--cream'):
    cards = ''.join(f'''
    <article class="review" data-reveal>
      <div class="review__top"><span class="review__stars" aria-hidden="true">{STARS}</span><span class="review__score">5.00 <span class="muted">/ 5</span></span></div>
      <p class="review__text">“{e(t)}”</p>
      <div class="review__who">{img('reviews/' + f + '.webp', '', 160, 160)} {e(n)}</div>
    </article>''' for n, f, t in REVIEWS)
    marquee_items = ''.join(f'<span class="marquee__item">Recent Reviews <i>✦</i></span>' for _ in range(6))
    return f'''
<section class="section {bg}" aria-labelledby="reviews-title" style="padding-top:clamp(3rem,6vw,5rem)">
  <div class="marquee" aria-hidden="true"><div class="marquee__track">{marquee_items}</div></div>
  <div class="wrap">
    <h2 id="reviews-title" class="visually-hidden">Recent Reviews</h2>
    <div class="stats" data-reveal-group>
      <div class="stat" data-reveal><div class="stat__num"><span data-count="1221">1,221</span></div><div class="stat__label">Verified reviews</div><div class="stat__stars" aria-hidden="true">{STARS}</div></div>
      <div class="stat" data-reveal><div class="stat__num"><span data-count="9.8" data-decimals="1">9.8</span><small>/ 10</small></div><div class="stat__label">Booking.com</div><div class="stat__stars" aria-hidden="true">{STARS}</div></div>
      <div class="stat" data-reveal><div class="stat__num"><span data-count="4.91" data-decimals="2">4.91</span><small>/ 5</small></div><div class="stat__label">Airbnb.com</div><div class="stat__stars" aria-hidden="true">{STARS}</div></div>
    </div>
    <div class="reviews" data-slider>
      <div class="section-head" style="margin-bottom:1.5rem">
        <p class="lead" style="margin:0">What guests say about their stay</p>
        <div class="slider-nav">
          <button class="icon-btn" type="button" data-slider-prev aria-label="Previous reviews">{icon('left')}</button>
          <button class="icon-btn" type="button" data-slider-next aria-label="Next reviews">{icon('right')}</button>
        </div>
      </div>
      <div class="reviews__track" data-slider-track data-reveal-group tabindex="0" aria-label="Guest reviews">{cards}</div>
    </div>
  </div>
</section>'''


def locations_section(btn='Book Now'):
    chips = ''.join(f'<li class="chip chip--light">{icon("pin")} {e(p)}</li>' for p in PLACES)
    return f'''
<section class="section" aria-labelledby="loc-title">
  <div class="wrap locations">
    <div data-reveal-group>
      <p class="eyebrow" data-reveal>Graz · Old Town</p>
      <h2 id="loc-title" class="split">Locations</h2>
      <p class="lead" data-reveal>{e(LOCATIONS_TEXT)}</p>
      <ul class="place-list" data-reveal aria-label="Nearby places">{chips}</ul>
      <div class="btn-row" data-reveal><a class="btn btn--terra" href="/book/">{e(btn)} {icon('arrow', 'icon--arrow')}</a><a class="btn btn--ghost" href="/apartments/">All Apartments</a></div>
    </div>
    <div class="locations__img" data-reveal="clip" data-parallax-host>{img('locations-graz.webp', 'Historic old-town building in Graz with ornate yellow facade and a corner bay window', 1400, 1400, extra=' data-parallax="0.08"')}</div>
  </div>
</section>'''


def cta(title='Ready to arrive, breathe and let go?', text='Book directly with Moritz – personally looked after, before, during and after your stay.'):
    return f'''
<section class="section section--dark cta">
  <div class="wrap" data-reveal-group>
    <h2 class="split">{e(title)}</h2>
    <p class="lead muted" data-reveal>{e(text)}</p>
    <div class="btn-row" data-reveal>
      <a class="btn btn--cream" href="/book/">Book Your Stay {icon('arrow', 'icon--arrow')}</a>
      <a class="btn btn--ghost" href="tel:{PHONE_TEL}">{icon('phone')} {PHONE}</a>
    </div>
  </div>
</section>'''


def bleed(src, alt, cap1, cap2):
    return f'''
<section class="bleed" aria-label="{e(cap1)} – {e(cap2)}">
  <div class="bleed__frame" data-bleed>
    <div class="bleed__media">{img(src, alt, 2000, 1500)}</div>
    <div class="bleed__caption"><span class="chip">{e(cap1)}</span><span class="chip">{e(cap2)}</span></div>
  </div>
</section>'''


# --------------------------------------------------------------------------
# Philosophie-Icons (wie im Original: Kreise · Sonne · Lampe)
# --------------------------------------------------------------------------
PHILO_ICONS = {
    'Design': '<svg class="stage__icon" viewBox="0 0 120 120" fill="none" stroke-width="2" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle cx="44" cy="76" r="30"/><circle cx="34" cy="86" r="16"/><circle cx="28" cy="92" r="6"/></svg>',
    'Warmth': '<svg class="stage__icon" viewBox="0 0 120 120" fill="none" stroke-width="2" aria-hidden="true"><circle cx="60" cy="60" r="16"/>' + ''.join(
        f'<line x1="60" y1="60" x2="{60 + 52 * __import__("math").cos(k * 3.14159 / 12):.1f}" y2="{60 + 52 * __import__("math").sin(k * 3.14159 / 12):.1f}" stroke-dasharray="0 24 28"/>' for k in range(24)) + '</svg>',
    'Vintage': '<svg class="stage__icon" viewBox="0 0 120 120" fill="none" stroke-width="2" aria-hidden="true"><path d="M38 52h44l-8-30H46z"/><path d="M60 52v40"/><path d="M60 64c8 2 12 8 12 14"/><ellipse cx="60" cy="98" rx="20" ry="6"/></svg>',
}
PHILOSOPHY = [
    ('Design', 'Lived-in, not staged. Old-building charm, clean lines and carefully chosen details, a signature style that runs through each of my apartments.'),
    ('Warmth', 'Every apartment has its own soul. Soft light, natural tones and a personal touch turn a place to stay into a feeling of home.'),
    ('Vintage', 'Flea-market finds, bentwood chairs and objects with a past. Timeless pieces that bring character, elegant yet easy to settle into.'),
]


def philosophy_stage():
    slides = ''.join(f'''
      <article class="stage__slide">
        <div class="wrap stage__grid">
          <div class="stage__num" aria-hidden="true">{i}</div>
          <div>
            {PHILO_ICONS[t]}
            <h3 class="stage__title"><span>{e(t)}</span></h3>
            <p class="stage__text" data-st>{e(txt)}</p>
          </div>
        </div>
      </article>''' for i, (t, txt) in enumerate(PHILOSOPHY, 1))
    return f'''
<section class="stage" data-stage aria-labelledby="philo-title">
  <div class="wrap stage__intro">
    <p class="eyebrow">What Casa Momo stands for</p>
    <h2 id="philo-title" class="split">My Philosophy</h2>
  </div>
  <div class="stage__slides">
    <div class="stage__dots" aria-hidden="true"><span class="is-active"></span><span></span><span></span></div>
    {slides}
  </div>
</section>'''


# --------------------------------------------------------------------------
# Seiten
# --------------------------------------------------------------------------
def build_home():
    floats = [
        ('deco/armchair.webp', 'left:-3%;top:12%;width:clamp(150px,22vw,330px)', 0.18, 1),
        ('deco/lamp.webp', 'right:3%;top:4%;width:clamp(110px,15vw,220px)', -0.12, -1),
        ('deco/radio.webp', 'left:16%;bottom:6%;width:clamp(90px,11vw,170px)', 0.25, 2),
        ('deco/cactus.webp', 'right:12%;bottom:4%;width:clamp(80px,9vw,140px)', 0.3, -2),
        ('deco/painting.webp', 'left:30%;top:2%;width:clamp(70px,8vw,120px)', -0.2, 1.5),
        ('deco/lilies.webp', 'right:30%;bottom:-2%;width:clamp(80px,9vw,140px)', 0.12, 1),
        ('deco/vase.webp', 'left:4%;bottom:18%;width:clamp(60px,7vw,110px)', -0.28, -1),
        ('deco/cushion.webp', 'right:-1%;top:44%;width:clamp(90px,10vw,160px)', 0.2, 2),
    ]
    floats_html = ''.join(f'<div class="float" style="{s}" data-parallax="{p}" data-rot="{r}">{img(f, "", 400, 400)}</div>' for f, s, p, r in floats)
    body = f'''
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">
    <video autoplay muted loop playsinline preload="metadata" poster="/img/hero-poster.webp" aria-hidden="true">
      <source src="/media/casa-momo-teaser.mp4" type="video/mp4">
    </video>
  </div>
  <div class="hero__content" data-hero-content>
    <h1 id="hero-title" class="visually-hidden">Casa Momo – Designer Apartments in Graz</h1>
    <p class="hero__word hero__word--top" aria-hidden="true">{''.join(f'<span style="--i:{i}">{c}</span>' for i, c in enumerate('CASA'))}</p>
    <div class="hero__bottom">
      <div class="hero__info">
        <p class="hero__tagline" data-hero style="--h:0">Boutique Apartments in the Historic Center of Graz</p>
        <p class="hero__rating" data-hero style="--h:1"><span class="stars" aria-hidden="true">{STARS}</span> <strong>9.8</strong> Booking.com · <strong>4.91</strong> Airbnb</p>
        <div class="btn-row" data-hero style="--h:2">
          <a class="btn btn--cream" href="/book/">Book Your Stay {icon('arrow', 'icon--arrow')}</a>
          <a class="btn btn--ghost" href="/apartments/">View all 9 apartments</a>
          <button class="icon-btn hero__video-btn" type="button" data-video-toggle><span class="visually-hidden">Pause video</span>{icon('pause')}</button>
        </div>
      </div>
      <p class="hero__word hero__word--bottom" aria-hidden="true">{''.join(f'<span style="--i:{i + 4}">{c}</span>' for i, c in enumerate('MOMO'))}</p>
    </div>
  </div>
</section>

<section class="section section--dark" id="intro" aria-label="Introduction">
  <div class="wrap">
    <p class="statement" data-wordfill>Between quiet minimalism and warm coziness a space emerges where you can arrive, breathe and let go.</p>
  </div>
</section>
<div class="section--dark">{bleed('interior-boutique-n3-living-room.webp', 'Sunlit apartment interior with herringbone parquet floor, tall windows and a wooden desk with a table lamp', 'Boutique N°3', 'Living Room')}</div>

<section class="section" aria-labelledby="apt-title">
  <div class="wrap">
    <div class="section-head" data-reveal-group>
      <div>
        <p class="eyebrow" data-reveal>Boutique · Loft · Garden · Urban</p>
        <h2 id="apt-title" class="split">Apartments <span class="count-badge" data-count="9">9</span></h2>
      </div>
      <a class="btn btn--ghost" href="/apartments/" data-reveal>All Apartments {icon('arrow', 'icon--arrow')}</a>
    </div>
    {apt_grid()}
  </div>
</section>

<section class="section section--dark" aria-labelledby="host-title">
  <div class="wrap host">
    <div data-reveal-group>
      <p class="eyebrow" data-reveal>Your host</p>
      <h2 id="host-title" class="split">Hi, I'm Moritz</h2>
      <p class="lead" data-reveal>I am the head and heart behind Casa Momo and hosting is what I love most. I've enjoyed having guests for as long as I can remember.</p>
      <p data-reveal>What I care about is simple: that you walk in and feel looked after. My apartments aren't staged. They're warm, lively homes you can truly settle into, where comfort always comes first. I fill them with timeless pieces and special finds that carry a story of their own, and that give each apartment its own character.</p>
      <p data-reveal>I look after my guests personally and with real joy, before, during and after your stay.</p>
      <p class="host__sign" data-reveal>– Moritz</p>
      <div class="btn-row" data-reveal><a class="btn btn--cream" href="/book/">Book Your Stay {icon('arrow', 'icon--arrow')}</a><a class="btn btn--ghost" href="/about/">More about Casa Momo</a></div>
    </div>
    <div class="host__img" data-reveal="clip" data-parallax-host>{img('moritz.webp', 'Moritz, the host of Casa Momo, standing in one of the bright apartments', 840, 1200, extra=' data-parallax="0.1"')}</div>
  </div>
</section>

<section class="floating section--cream" aria-labelledby="feel-title" data-parallax-host>
  {floats_html}
  <div class="wrap floating__inner">
    <h2 id="feel-title" class="floating__title split">Feel at Home. <em>Beautifully.</em></h2>
    <p class="floating__quote" data-reveal>I believe a temporary home deserves just as much care as your own home.</p>
  </div>
</section>

{bleed('interior-boutique-n1-living-room.webp', 'Sunlit apartment interior with herringbone parquet floor, tall windows and a wooden desk in front of a weathered green wall', 'Boutique N°1', 'Living Room')}

{philosophy_stage()}

{reviews_section()}

<div class="scroll-rows section--dark" aria-hidden="true">
  <div class="scroll-row" data-scroll-x="-0.35"><span>Boutique</span><em>·</em> <span>Loft</span><em>·</em> <span>Garden</span><em>·</em> <span>Urban</span><em>·</em> <span>Boutique</span><em>·</em> <span>Loft</span><em>·</em> <span>Garden</span><em>·</em> <span>Urban</span></div>
  <div class="scroll-row" data-scroll-x="0.25" style="margin-left:-60vw"><span>Graz</span><em>·</em> <span>Schlossberg</span><em>·</em> <span>Old Town</span><em>·</em> <span>Mur Island</span><em>·</em> <span>Graz</span><em>·</em> <span>Schlossberg</span><em>·</em> <span>Old Town</span></div>
</div>

{locations_section()}
'''
    page('/', 'Casa Momo • Boutique Apartments in Graz',
         'Personally designed apartments for short and longer stays, between quiet minimalism and warm coziness. Discover boutique, garden, loft and urban apartments.',
         body, hero=True)


def build_apartments():
    types = ''.join(f'<button class="pill" type="button" data-type="{t.lower()}" aria-pressed="{"true" if t == "All" else "false"}">{t}</button>'
                    for t in ['All', 'Boutique', 'Loft', 'Garden', 'Urban'])
    body = f'''
<section class="page-head">
  <div class="wrap" data-reveal-group>
    <ol class="breadcrumb" data-reveal><li><a href="/">Home</a></li><li aria-current="page">Apartments</li></ol>
    <p class="eyebrow" data-reveal>9 apartments in the old town of Graz</p>
    <h1 class="split">Apartments with Soul</h1>
    <p class="lead muted" data-reveal style="max-width:46ch">Four boutique, three loft, one garden and one urban apartment, each designed with care for a comfortable stay.</p>
  </div>
</section>
<section class="section" style="padding-top:0" aria-label="All apartments">
  <div class="wrap">
    <div class="filters" data-filters role="group" aria-label="Filter apartments">
      <div class="filters__group"><span class="filters__label">Type:</span>{types}</div>
      <div class="filters__group">
        <label class="visually-hidden" for="f-guests">Guests</label>
        <select id="f-guests" data-guests>
          <option value="0">Any number of guests</option>
          {''.join(f'<option value="{n}">{n}+ guests</option>' for n in range(2, 7))}
        </select>
        <button class="pill" type="button" data-toggle="parking" aria-pressed="false">{icon('parking')} Free Parking</button>
        <button class="pill" type="button" data-toggle="pets" aria-pressed="false">{icon('paw')} Pets welcome</button>
      </div>
      <p class="filters__result" data-filter-result aria-live="polite" style="margin:0">9 of 9 apartments</p>
    </div>
    <div class="empty-note" data-filter-empty><p>No apartment matches all filters.</p><button class="btn btn--small" type="button" data-reset>Show all apartments</button></div>
    {apt_grid(text=True, filterable=True)}
  </div>
</section>
{reviews_section()}
{locations_section('Book Your Stay')}
'''
    page('/apartments/', 'Apartments in Graz • Boutique, Garden, Loft & Urban',
         'Browse all Casa Momo apartments: four boutique, one garden, three loft and one urban apartment, each designed with care for a comfortable stay.',
         body, current='apartments')


def build_detail(a, idx):
    fd = dict(a['features'])
    bedrooms = fd['Bedrooms']
    quick = [
        ('area', f'{a["size"]} m²', 'Apartment size'),
        ('guests', f'{a["guests"]} guest{"s" if a["guests"] > 1 else ""}', 'Maximum'),
        ('bed', bedrooms if bedrooms == 'Studio' else f'{bedrooms} bedroom{"s" if bedrooms != "1" else ""}', fd['Bed Sizes']),
        ('parking', fd['Parking'].split(' / ')[0], fd['Parking'].split(' / ')[1] if ' / ' in fd['Parking'] else ''),
    ]
    quick_html = ''.join(f'<div class="quick-fact" data-reveal>{icon(i)}<div><strong>{e(v)}</strong><span>{e(s)}</span></div></div>' for i, v, s in quick)
    n = len(a['gallery'])
    slides = ''.join(
        f'<figure class="gallery__slide{" is-active" if k == 0 else ""}" data-caption="{e(g["cap"])}" style="margin:0">{img(g["file"], g["alt"], g["size"][0], g["size"][1], lazy=k > 1)}</figure>'
        for k, g in enumerate(a['gallery']))
    thumbs = ''.join(
        f'<button class="gallery__thumb" type="button" aria-label="Photo {k + 1}: {e(g["cap"])}">{img(g["file"], "", g["size"][0], g["size"][1])}</button>'
        for k, g in enumerate(a['gallery']))
    feats = ''.join(f'<div>{icon(FEATURE_ICONS[k])}<dt>{e(k)}</dt><dd>{e(v)}</dd></div>' for k, v in a['features'])
    near = NEARBY.get(a['slug'])
    near_html = ('<ul class="place-list" aria-label="Distances">' + ''.join(
        f'<li class="chip chip--light">{icon("arrow")} {e(p)} <strong>{e(d)}</strong></li>' for p, d in near) + '</ul>') if near else ''
    others = [APTS[(idx + 1) % len(APTS)], APTS[(idx + 2) % len(APTS)]]
    body = f'''
<section class="page-head" style="padding-bottom:1rem">
  <div class="wrap">
    <ol class="breadcrumb"><li><a href="/">Home</a></li><li><a href="/apartments/">Apartments</a></li><li aria-current="page">{e(a['name'])}</li></ol>
    <div class="detail-head">
      <h1 class="split">{e(a['name'])} <small>– Designer Apartment in Graz</small></h1>
      <div class="btn-row"><a class="btn btn--terra" href="/book/?apartment={a['slug']}">Check Availability {icon('arrow', 'icon--arrow')}</a></div>
    </div>
    <div class="quick-facts" data-reveal-group>{quick_html}</div>

    <div class="gallery" data-gallery>
      <div class="gallery__main" tabindex="0" aria-roledescription="carousel" aria-label="Photos of {e(a['name'])}">
        {slides}
        <div class="gallery__bar">
          <div class="gallery__caption"><span class="chip" data-gallery-caption>{e(a['gallery'][0]['cap'])}</span><span class="chip" data-gallery-counter>1 / {n}</span></div>
          <div class="slider-nav">
            <button class="icon-btn" type="button" data-open-lightbox aria-label="Show photo full screen">{icon('expand')}</button>
            <button class="icon-btn" type="button" data-gallery-prev aria-label="Previous photo">{icon('left')}</button>
            <button class="icon-btn" type="button" data-gallery-next aria-label="Next photo">{icon('right')}</button>
          </div>
        </div>
      </div>
      <div class="gallery__thumbs">{thumbs}</div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:clamp(2.5rem,5vw,4rem)" aria-labelledby="details-title">
  <div class="wrap detail-body">
    <div>
      <p class="eyebrow">Apartment</p>
      <h2 id="details-title" class="split">Details</h2>
      <h3>Description</h3>
      <p class="lead" data-reveal>{e(a['description'])}</p>
      <h3 style="margin-top:2.5rem">Features</h3>
      <dl class="features">{feats}</dl>
    </div>
    <aside class="book-box" aria-label="Book {e(a['name'])}">
      <h2>{e(a['name'])}</h2>
      <ul>
        <li>{icon('area')} {a['size']} m² · up to {a['guests']} guests</li>
        <li>{icon('check')} Free cancellation up to 5 days before arrival</li>
        <li>{icon('check')} Check-in from 4:00 pm · Check-out by 11:00 am</li>
        <li>{icon('check')} Final cleaning included</li>
      </ul>
      <a class="btn btn--cream" href="/book/?apartment={a['slug']}">Check Availability {icon('arrow', 'icon--arrow')}</a>
      <p class="book-box__contact" style="margin:0">Questions? Call Moritz: <a href="tel:{PHONE_TEL}">{PHONE}</a><br>or write to <a href="mailto:{EMAIL}">{EMAIL}</a></p>
    </aside>
  </div>
</section>

<section class="section section--cream" aria-labelledby="map-title">
  <div class="wrap">
    <div class="section-head" data-reveal-group>
      <div><p class="eyebrow" data-reveal>Graz · Old Town</p><h2 id="map-title" class="split">Location</h2></div>
      <a class="btn btn--ghost" href="{a['maps']}" target="_blank" rel="noopener" data-reveal>{icon('pin')} Open in Maps</a>
    </div>
    <a class="map" href="{a['maps']}" target="_blank" rel="noopener" data-reveal="scale" aria-label="Location of {e(a['name'])} – open in Google Maps">
      {img(a['mapFile'], 'Map of central Graz showing the location of ' + a['name'] + ' near Main Square, Schlossberg, Stadtpark and Jakominiplatz', 1600, 1000)}
      <span class="map__pulse" style="--x:44%;--y:50%"></span>
      <span class="btn btn--small">{icon('pin')} Open in Maps {icon('arrow', 'icon--arrow')}</span>
    </a>
    {near_html}
  </div>
</section>

<section class="section" aria-labelledby="other-title">
  <div class="wrap">
    <div class="section-head" data-reveal-group>
      <h2 id="other-title" class="split">Other Places to Stay</h2>
      <a class="btn btn--ghost" href="/apartments/" data-reveal>All Apartments {icon('arrow', 'icon--arrow')}</a>
    </div>
    <div class="apt-grid" data-reveal-group style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">{''.join(apt_card(o) for o in others)}</div>
  </div>
</section>
{cta()}
<div class="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" aria-hidden="true">
  <img src="" alt="">
  <button class="icon-btn lightbox__close" type="button" aria-label="Close">{icon('close')}</button>
  <button class="icon-btn lightbox__prev" type="button" aria-label="Previous photo">{icon('left')}</button>
  <button class="icon-btn lightbox__next" type="button" aria-label="Next photo">{icon('right')}</button>
  <p class="lightbox__caption"></p>
</div>
'''
    page(f'/apartments/{a["slug"]}/', a['title'], a['meta'], body, current='apartments')


def build_about():
    body = f'''
<section class="page-head">
  <div class="wrap" data-reveal-group>
    <ol class="breadcrumb" data-reveal><li><a href="/">Home</a></li><li aria-current="page">About</li></ol>
    <p class="eyebrow" data-reveal>A home away from home</p>
    <h1 class="split">About Casa Momo</h1>
  </div>
</section>
<section class="section section--dark" aria-labelledby="philo-title">
  <div class="wrap" style="display:grid;gap:2rem">
    <h2 id="philo-title" class="split" style="color:#e6a57f">My Philosophy</h2>
    <p class="statement" style="max-width:26ch;font-size:clamp(1.8rem,1.2rem + 2.6vw,3.6rem)" data-wordfill>I believe a temporary home deserves as much care as your own.</p>
    <div class="lead" style="max-width:62ch" data-reveal-group>
      <p data-reveal>That's why every Casa Momo apartment is thoughtfully designed: calm colors, natural materials, clean lines. Aesthetics that don't shout, but stay with you. Nothing more, nothing less. Just what matters.</p>
      <p data-reveal>Somewhere between quiet minimalism and warm coziness, you'll find a place to arrive, breathe and let go. Not just somewhere to stay, but a small, personal home away from home.</p>
    </div>
  </div>
</section>
{philosophy_stage().replace('id="philo-title"', 'id="philo-title-2"').replace('aria-labelledby="philo-title"', 'aria-labelledby="philo-title-2"').replace('>My Philosophy<', '>Design · Warmth · Vintage<')}
<section class="section" aria-labelledby="host-title">
  <div class="wrap host">
    <div data-reveal-group>
      <p class="eyebrow" data-reveal>Your host</p>
      <h2 id="host-title" class="split">Hi, I'm Moritz</h2>
      <p class="lead" data-reveal>I studied tourism and spent many years working in restaurants, hotels and catering, so I know hospitality from hands-on experience, not just in theory.</p>
      <p data-reveal>In 2021, I combined it with my second great passion, interior design and Casa Momo was born. I look after my guests personally and I'm happy to help with anything before, during and after your stay.</p>
      <p data-reveal>What matters most to me: warmth, comfort and a design you won't find anywhere else. I look forward to welcoming you to Casa Momo.</p>
      <p class="host__sign" data-reveal>– Moritz</p>
      <div class="btn-row" data-reveal><a class="btn btn--terra" href="/book/">Book Your Stay {icon('arrow', 'icon--arrow')}</a><a class="btn btn--ghost" href="/contact/">Contact Moritz</a></div>
    </div>
    <div class="host__img" data-reveal="clip" data-parallax-host>{img('moritz.webp', 'Moritz, the host of Casa Momo, standing in one of the bright apartments', 840, 1200, extra=' data-parallax="0.1"')}</div>
  </div>
</section>
{bleed('interior-loft-n3-living-room.webp', 'Cactus collection under the sloped roof in front of a white plaster relief in Loft N°3', 'Loft N°3', 'Living Room')}
{locations_section('Book Your Stay')}
'''
    page('/about/', 'About Casa Momo • A Home Away From Home',
         'Casa Momo stands for warm, thoughtfully designed apartments where you can arrive, breathe and let go: a small, personally designed home away from home.',
         body, current='about')


def build_contact():
    body = f'''
<section class="page-head" style="padding-bottom:0">
  <div class="wrap">
    <ol class="breadcrumb"><li><a href="/">Home</a></li><li aria-current="page">Contact</li></ol>
  </div>
</section>
<section class="section" style="padding-top:1rem" aria-labelledby="contact-title">
  <div class="wrap contact-grid">
    <div data-reveal-group>
      <p class="eyebrow" data-reveal>Contact</p>
      <h1 id="contact-title" class="split" style="font-size:clamp(2.2rem,1.6rem + 2.6vw,4rem)">Do you have a question about the apartments, the location, or your stay?</h1>
      <p class="lead" data-reveal>Feel free to send me an <a href="mailto:{EMAIL}">email</a> or give me a call at <a href="tel:{PHONE_TEL}">{PHONE}</a>. I'd be happy to help you personally ☺</p>
      <div class="contact-cards">
        <a class="contact-card" href="tel:{PHONE_TEL}" data-reveal><span class="contact-card__icon">{icon('phone')}</span><span><small>Call Moritz</small><strong>{PHONE}</strong></span></a>
        <a class="contact-card" href="mailto:{EMAIL}" data-reveal><span class="contact-card__icon">{icon('mail')}</span><span><small>Send an email</small><strong>{EMAIL}</strong></span></a>
        <a class="contact-card" href="{INSTAGRAM}" target="_blank" rel="noopener" data-reveal><span class="contact-card__icon">{icon('instagram')}</span><span><small>Follow on Instagram</small><strong>@casamomo.at</strong></span></a>
      </div>
    </div>
    <div class="contact-photo" data-reveal="clip" data-parallax-host>
      {img('interior-loft-n2-sklum-chair.webp', 'Chrome wire chair with a cognac cushion at a blue table in Loft N°2', 2000, 1500, extra=' data-parallax="0.08"')}
      <div class="bleed__caption"><span class="chip">Loft N°2</span><span class="chip">Sklum Chair</span></div>
    </div>
  </div>
</section>
<section class="section section--cream" aria-labelledby="form-title">
  <div class="wrap" style="max-width:860px">
    <h2 id="form-title" class="split">Or write me right here</h2>
    <form class="form" data-contact-form>
      <div class="form__row">
        <label>Your name<input name="name" autocomplete="name" required></label>
        <label>Your email<input name="email" type="email" autocomplete="email" required></label>
      </div>
      <div class="form__row">
        <label>Phone (optional)<input name="phone" type="tel" autocomplete="tel"></label>
        <label>My question is about<select name="topic"><option>The apartments</option><option>The location</option><option>My stay</option><option>Something else</option></select></label>
      </div>
      <label>Message<textarea name="message" required></textarea></label>
      <p class="form__hint">Your email program opens with the message ready to send to {EMAIL}.</p>
      <div><button class="btn btn--terra" type="submit">{icon('mail')} Send message</button></div>
    </form>
  </div>
</section>
'''
    page('/contact/', 'Contact • Casa Momo',
         'Get in touch with Casa Momo if you have a question about the apartments, the location or your stay.', body, current='contact')


def build_book():
    items = []
    for a in APTS:
        imgs = ''.join(img(g['file'], g['alt'], g['size'][0], g['size'][1], cls='is-active' if k == 0 else '', lazy=k > 0)
                       for k, g in enumerate(a['gallery']))
        items.append(f'''
    <article class="book-item" id="{a['slug']}" data-book-item data-guests="{a['guests']}" data-reveal>
      <div class="book-item__slider">
        {imgs}
        <span class="chip book-item__counter" data-photo-count>1 / {len(a['gallery'])}</span>
        <div class="book-item__nav">
          <button class="icon-btn" type="button" data-photo-prev aria-label="Previous photo of {e(a['name'])}">{icon('left')}</button>
          <button class="icon-btn" type="button" data-photo-next aria-label="Next photo of {e(a['name'])}">{icon('right')}</button>
        </div>
      </div>
      <div class="book-item__body">
        <h2><a href="/apartments/{a['slug']}/">{e(a['name'])}</a></h2>
        {facts(a)}
        <p style="margin:0">{e(a['short'])}</p>
        <p class="muted" style="margin:0;font-size:1rem">{icon('calendar')} Choose your dates to see the price</p>
        <span class="fit fit--ok">{icon('check')} Fits your group</span>
        <span class="fit fit--no">{icon('x')} Too small for your group (max. {a['guests']} guests)</span>
        <div class="book-item__actions">
          <button class="btn btn--terra" type="button" data-request="{e(a['name'])}">{icon('calendar')} Check dates</button>
          <a class="btn btn--ghost" href="/apartments/{a['slug']}/">View apartment</a>
        </div>
      </div>
    </article>''')
    guests = ''.join(f'<option value="{n}"{" selected" if n == 2 else ""}>{n} adult{"s" if n > 1 else ""}</option>' for n in range(1, 7))
    body = f'''
<section class="page-head">
  <div class="wrap" data-reveal-group>
    <ol class="breadcrumb" data-reveal><li><a href="/">Home</a></li><li aria-current="page">Book</li></ol>
    <p class="eyebrow" data-reveal>Direct booking · best price</p>
    <h1 class="split">Book Your Stay</h1>
    <form class="search" data-search data-reveal aria-label="Search availability">
      <label><span>Arrival</span><input type="date" name="arrival" required></label>
      <label><span>Departure</span><input type="date" name="departure" required></label>
      <label><span>Guests</span><select name="guests">{guests}</select></label>
      <button class="btn btn--terra" type="submit">Search {icon('arrow', 'icon--arrow')}</button>
    </form>
    <p class="search__note" data-search-note aria-live="polite">Choose your dates and the number of guests – we show you which apartments fit.</p>
    <div class="demo-note" data-reveal>{icon('info')}<p style="margin:0"><strong>Demo-Hinweis:</strong> Im Livebetrieb werden hier – wie auf der aktuellen Seite – die Echtzeit-Verfügbarkeit und Preise aus Smoobu angezeigt und direkt über Stripe bezahlt. In dieser Vorschau wird eine Buchungsanfrage per E-Mail erstellt.</p></div>
  </div>
</section>
<section class="section" style="padding-top:0" aria-label="Apartments to book">
  <div class="wrap"><div class="book-list">{''.join(items)}</div></div>
</section>
<section class="section section--cream" aria-labelledby="good-title">
  <div class="wrap" style="max-width:980px">
    <h2 id="good-title" class="split">Good to know</h2>
    <dl class="features" data-reveal>
      <div>{icon('calendar')}<dt>Check-in &amp; check-out</dt><dd>Check-in from 4:00 pm · Check-out by 11:00 am</dd></div>
      <div>{icon('check')}<dt>Cancellation</dt><dd>Free cancellation up to 5 days before arrival</dd></div>
      <div>{icon('sparkle')}<dt>Prices</dt><dd>Final prices per stay, final cleaning included</dd></div>
      <div>{icon('info')}<dt>Tourist tax</dt><dd>City of Graz: €2.80 per person (15+) per night, shown separately</dd></div>
      <div>{icon('bed')}<dt>Baby cot</dt><dd>€20 per stay, incl. mattress, sheet, blanket and pillow</dd></div>
      <div>{icon('paw')}<dt>Pets</dt><dd>Welcome in Loft N°1, Garden N°1 and Urban N°1 – by prior arrangement</dd></div>
    </dl>
    <p style="margin-top:1.5rem"><a href="/terms/">Read the full Terms &amp; Conditions</a></p>
  </div>
</section>
<dialog class="dialog" id="request-dialog" aria-labelledby="dlg-title">
  <div class="dialog__inner">
    <div class="dialog__head">
      <div><p class="eyebrow" style="margin-bottom:.4rem">Booking request</p><h2 id="dlg-title">Check dates</h2></div>
      <button class="icon-btn" type="button" data-dialog-close aria-label="Close">{icon('close')}</button>
    </div>
    <form class="form">
      <label>Apartment<input name="apartment" readonly></label>
      <div class="form__row">
        <label>Arrival<input type="date" name="d_arrival" required></label>
        <label>Departure<input type="date" name="d_departure" required></label>
      </div>
      <div class="form__row">
        <label>Guests<select name="d_guests">{''.join(f'<option>{n}</option>' for n in range(1, 7))}</select></label>
        <label>Your name<input name="name" autocomplete="name" required></label>
      </div>
      <div class="form__row">
        <label>Email<input type="email" name="email" autocomplete="email" required></label>
        <label>Phone<input type="tel" name="phone" autocomplete="tel"></label>
      </div>
      <label>Message (optional)<textarea name="message" placeholder="e.g. arrival time, baby cot, pets …"></textarea></label>
      <div class="demo-note">{icon('info')}<p style="margin:0">Demo: Live wird hier direkt gebucht und bezahlt (Smoobu + Stripe).</p></div>
      <div class="btn-row"><button class="btn btn--terra" type="submit">{icon('mail')} Send request</button><button class="btn btn--ghost" type="button" data-dialog-close>Cancel</button></div>
    </form>
  </div>
</dialog>
'''
    page('/book/', 'Book Your Stay • Casa Momo Apartments Graz',
         'Check live availability and prices for all Casa Momo apartments in Graz and book directly – Boutique, Loft, Garden and Urban.',
         body)


# --------------------------------------------------------------------------
# Rechtliches (Texte 1:1 vom Original)
# --------------------------------------------------------------------------
def legal_page(path, title, h1, meta, inner):
    body = f'''
<section class="page-head" style="padding-bottom:1rem">
  <div class="wrap">
    <ol class="breadcrumb"><li><a href="/">Home</a></li><li aria-current="page">{e(h1)}</li></ol>
    <h1 class="split">{e(h1)}</h1>
  </div>
</section>
<section class="section" style="padding-top:1rem">
  <div class="wrap legal">{inner}</div>
</section>'''
    page(path, title, meta, body)


IMPRINT = f'''
<p class="lead">Information pursuant to § 5 of the Austrian E-Commerce Act (ECG) and disclosure pursuant to § 25 of the Austrian Media Act (MedienG).</p>
<h2>Owner &amp; operator</h2>
<p>Moritz Steinlechner, Casa Momo<br>Schönaugasse 76, 8010 Graz, Austria</p>
<h2>Company details</h2>
<p>Legal form: sole proprietorship (Einzelunternehmen)<br>Trade authority: Magistrat Graz<br>Member of the Austrian Economic Chamber, Styria (WKO Steiermark)<br>Trade regulations: Austrian Trade, Commerce and Industry Regulation Act (GewO), available at <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener">ris.bka.gv.at</a></p>
<h2>Contact</h2>
<p>Phone: <a href="tel:{PHONE_TEL}">{PHONE}</a><br>Email: <a href="mailto:{EMAIL}">{EMAIL}</a></p>
<h2>Business activity</h2>
<p>Rental of holiday apartments (accommodation) in Graz.</p>
<h2>Purpose of this website</h2>
<p>Information about the Casa Momo apartments and the option to book them directly.</p>
<h2>Liability for content and links</h2>
<p>The content of this website is created with the greatest care. However, no guarantee can be given for its accuracy, completeness or timeliness.</p>
<p>The operators of linked external websites are solely responsible for their content. No unlawful content was apparent at the time of linking.</p>
<h2>Copyright</h2>
<p>The texts, photos and graphics on this website are protected by copyright. Any use requires prior permission.</p>
<p>Map data: © OpenStreetMap contributors (ODbL).</p>
<h2>Design &amp; development</h2>
<p>Timi</p>'''

TERMS = f'''
<p class="lead">General terms and conditions for the rental of the Casa Momo apartments, Moritz Steinlechner, Schönaugasse 76, 8010 Graz, Austria.</p>
<h2>1. Scope</h2>
<p>These terms apply to the short-term rental of the Casa Momo apartments to guests for private or business stays.</p>
<p>For bookings made through platforms (e.g. Airbnb or Booking.com), the terms of the respective platform also apply. Where they conflict with these terms, the platform’s terms take precedence.</p>
<h2>2. Booking &amp; contract</h2>
<p>A booking creates a binding accommodation contract. For direct bookings on our website, the contract is concluded once the payment has been completed successfully; you will receive a confirmation by email.</p>
<p>The booking applies to the stated number of guests and the booked period.</p>
<h2>3. No right of withdrawal</h2>
<p>Under § 18 (1) no. 10 of the Austrian Distance and Off-Premises Contracts Act (FAGG), there is no statutory right of withdrawal for accommodation services booked for specific dates. The cancellation policy under section 6 applies.</p>
<h2>4. Check-in &amp; check-out</h2>
<ul><li>Check-in from 4:00 pm</li><li>Check-out by 11:00 am</li><li>Earlier check-in or later check-out is possible subject to availability and for an additional fee.</li></ul>
<h2>5. Prices &amp; payment</h2>
<p>All prices are final prices in euros per stay and include the final cleaning.</p>
<p>The City of Graz tourist tax (currently €2.80 per person aged 15 and over per night) is not included in the accommodation price and is shown separately.</p>
<p>For direct bookings on our website, the total amount including the tourist tax is paid at the time of booking via the payment provider Stripe. For bookings through platforms, the platform’s payment terms apply.</p>
<h2>6. Cancellation policy</h2>
<p><strong>Free cancellation up to 5 days before arrival:</strong> you can cancel free of charge up to 5 days before your arrival date and receive a full refund. Example: for arrival on 10 December, cancellation is free up to and including 5 December.</p>
<p><strong>Cancellation from 4 days before arrival and no-shows:</strong> the full price of the stay is charged. The tourist tax is refunded, as it only applies to nights actually stayed.</p>
<p><strong>Early departure:</strong> if you leave early, the price of the stay is not refunded. The tourist tax for unused nights is refunded.</p>
<p><strong>How to cancel:</strong> send an email to <a href="mailto:{EMAIL}">{EMAIL}</a>. The time your message reaches us is what counts. Refunds go back to the payment method you used and usually take 5–10 business days.</p>
<p><strong>Changing your dates:</strong> if your plans change, feel free to ask us about different dates. We will do our best to find a solution, as long as the apartment is available.</p>
<p>For bookings made through platforms (e.g. Airbnb or Booking.com), the cancellation policy of the respective platform applies.</p>
<h2>7. Use of the apartment</h2>
<ul><li>The apartment may only be used by the number of guests booked.</li><li>Parties, events and loud celebrations are not permitted.</li><li>Smoking is not allowed in the apartment.</li><li>Pets are only allowed by prior arrangement.</li></ul>
<h2>8. Liability</h2>
<p>The guest is liable for damage culpably caused during the stay by them or by those travelling with them.</p>
<p>The host is only liable for the guest’s personal belongings in cases of intent or gross negligence. Liability for personal injury remains unaffected.</p>
<h2>9. Cleaning &amp; equipment</h2>
<p>The apartment is handed over clean and fully equipped. The regular final cleaning is included; exceptional soiling may be charged separately.</p>
<h2>10. Additional services</h2>
<ul><li>Baby cot: €20 per stay (incl. mattress, sheet, blanket and pillow; please request in advance)</li><li>Further services by arrangement.</li></ul>
<h2>11. House rules</h2>
<p>The house rules are available in the apartment or are sent before arrival. They form part of these terms and must be observed throughout the stay.</p>
<h2>12. Privacy</h2>
<p>How we process your data is explained in our <a href="/privacy/">Privacy Policy</a>.</p>
<h2>13. Applicable law &amp; jurisdiction</h2>
<p>Austrian law applies. The place of jurisdiction is Graz. If the guest is a consumer, mandatory consumer protection provisions and the statutory places of jurisdiction remain unaffected.</p>
<p class="updated"><strong>Last updated</strong><br>October 2026</p>'''

PRIVACY = f'''
<!-- HINWEIS für den Livegang: Abschnitt "Visiting the website" nennt noch Framer als Hoster –
     beim Umzug auf Netlify entsprechend anpassen (Netlify, Inc., San Francisco). -->
<p class="lead">Protecting your personal data is important to us. We process your data exclusively on the basis of the statutory provisions (GDPR, Austrian Data Protection Act, Austrian Telecommunications Act 2021). Here you can find out which data we process, for what purpose and on what legal basis.</p>
<h2>Controller</h2>
<p>Moritz Steinlechner, Casa Momo<br>Schönaugasse 76, 8010 Graz, Austria<br>Email: <a href="mailto:{EMAIL}">{EMAIL}</a> · Phone: <a href="tel:{PHONE_TEL}">{PHONE}</a></p>
<h2>Visiting the website</h2>
<p>Our website is hosted by Framer B.V. (Amsterdam, Netherlands). When you visit it, technically necessary data is processed: IP address, date and time, the page requested, and your browser and operating system. This is required to provide the website securely and reliably (legitimate interest, Art. 6(1)(f) GDPR).</p>
<p>For anonymous visitor statistics we use Framer’s analytics. It works without cookies and without user profiles; no conclusions can be drawn about individual persons.</p>
<p>Fonts and images are loaded from our website or Framer’s network, not from Google or other third parties.</p>
<h2>Cookies</h2>
<p>Our website does not set any cookies and does not use any tracking or advertising services. For bookings, the page briefly remembers in your browser’s session storage which apartment you selected; this entry is deleted at the latest when you close the tab.</p>
<h2>Contacting us</h2>
<p>If you contact us by email or phone, we process your details in order to answer your enquiry (Art. 6(1)(b) and (f) GDPR).</p>
<h2>Booking on our website</h2>
<p>For direct bookings we process your name, email address, phone number, billing address, travel dates, number of guests and the payment status. The legal basis is the performance of the contract (Art. 6(1)(b) GDPR). We use the following service providers for this:</p>
<ul>
<li>Smoobu GmbH, Berlin (Germany): booking and calendar system in which your booking is stored.</li>
<li>Stripe Payments Europe Ltd., Dublin (Ireland): payment processing. You enter your payment details (e.g. card number) directly with Stripe; we do not receive them. More information: <a href="https://stripe.com/privacy" target="_blank" rel="noopener">stripe.com/privacy</a></li>
<li>Cloudflare, Inc. (USA): operation of our booking interface, which transmits availability, prices and your booking to Smoobu and Stripe.</li>
</ul>
<h2>Bookings through platforms</h2>
<p>If you book through Airbnb, Booking.com or another platform, we receive the data required for the booking from the platform. The platform’s privacy policy applies to the processing on the platform.</p>
<h2>Legal obligations</h2>
<p>As an accommodation provider we are legally required to record guest data (Austrian Registration Act, guest register), to pay the City of Graz tourist tax and to keep tax records (Art. 6(1)(c) GDPR).</p>
<h2>Disclosure of data</h2>
<p>Data is only passed on where this is necessary for the booking or required by law: to the service providers named above, to authorities in connection with registration and tax obligations, to our tax advisor and – where needed to organise your stay, such as the arrival date – to cleaning companies. Data is never passed on for advertising purposes.</p>
<h2>Transfers to third countries</h2>
<p>Some service providers (e.g. Cloudflare and Stripe, as well as subcontractors of Framer) may also process data in the USA. Such transfers are based on the EU-US Data Privacy Framework or the EU Standard Contractual Clauses.</p>
<h2>Storage period</h2>
<p>We only store personal data for as long as is necessary for processing the booking or as required by statutory retention obligations. Booking and invoice data is kept for seven years in accordance with § 132 of the Austrian Federal Fiscal Code (BAO). Enquiries that do not lead to a booking are deleted after one year at the latest.</p>
<h2>Your rights</h2>
<p>You have the right to access, rectification, erasure, restriction of processing, data portability and objection. To exercise these rights, write to us at <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>
<p>If you believe that the processing of your data violates data protection law, you can lodge a complaint with the Austrian Data Protection Authority: Barichgasse 40–42, 1030 Vienna, Austria, <a href="https://www.dsb.gv.at" target="_blank" rel="noopener">dsb.gv.at</a>.</p>
<h2>External links</h2>
<p>Our website links to Instagram, LinkedIn and Google Maps. These services are not embedded; their privacy policies only apply once you click a link.</p>
<p class="updated"><strong>Last updated</strong><br>October 2026</p>'''


def build_404():
    body = f'''
<section class="section" style="min-height:60vh;display:grid;place-items:center;text-align:center">
  <div class="wrap">
    <p class="eyebrow">Error 404</p>
    <h1 class="split">This room is not on our map.</h1>
    <p class="lead muted">The page you are looking for does not exist (anymore).</p>
    <div class="btn-row" style="justify-content:center"><a class="btn btn--terra" href="/">Back to Home</a><a class="btn btn--ghost" href="/apartments/">All Apartments</a></div>
  </div>
</section>'''
    page('/404', 'Page not found • Casa Momo', 'This page does not exist.', body)


if __name__ == '__main__':
    build_home()
    build_apartments()
    for i, a in enumerate(APTS):
        build_detail(a, i)
    build_about()
    build_contact()
    build_book()
    legal_page('/imprint/', 'Imprint • Casa Momo Graz', 'Imprint', 'Imprint of Casa Momo, Moritz Steinlechner, Graz.', IMPRINT)
    legal_page('/terms/', 'Terms & Conditions • Casa Momo Graz', 'Terms & Conditions', 'General terms and conditions for the rental of the Casa Momo apartments in Graz.', TERMS)
    legal_page('/privacy/', 'Privacy Policy • Casa Momo Graz', 'Privacy Policy', 'Privacy policy of Casa Momo, Graz.', PRIVACY)
    build_404()

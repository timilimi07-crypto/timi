#!/usr/bin/env python3
"""Erzeugt alle Seiten der JORDAN Haustechnik Demo-Website nach ../site.

Inhalte (Texte, Bilder, Rechtstexte) stammen von haustechnik-bargeshagen.de.
Aufruf:  python3 jordan-haustechnik/_build/build.py
"""
import html
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.normpath(os.path.join(HERE, '..', 'site'))
e = html.escape

FIRMA = 'JORDAN Haustechnik GmbH'
PHONE = '038203 912040'
PHONE_TEL = '+4938203912040'
FAX = '038203 912042'
EMAIL = 'info@jordan-ht.de'
STREET = 'Reuterstrasse 1b'
CITY = '18211 Bargeshagen'
MAPS = 'https://www.google.com/maps/search/?api=1&query=Jordan+Haustechnik+Reuterstrasse+1b+18211+Bargeshagen'
HOURS = [('Montag – Donnerstag', '07:00 – 16:30 Uhr'), ('Freitag', '07:00 – 14:30 Uhr')]

# ---------------------------------------------------------------------------
# Icons (Linien-Icons, 24x24)
# ---------------------------------------------------------------------------
ICONS = {
    'arrow': '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    'right': '<path d="m9 18 6-6-6-6"/>',
    'left': '<path d="m15 18-6-6 6-6"/>',
    'down': '<path d="m6 9 6 6 6-6"/>',
    'up': '<path d="m6 15 6-6 6 6"/>',
    'phone': '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z"/>',
    'mail': '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
    'fax': '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/>',
    'pin': '<path d="M12 21.5s-7.5-6.4-7.5-12.5a7.5 7.5 0 0 1 15 0c0 6.1-7.5 12.5-7.5 12.5z"/><circle cx="12" cy="9" r="2.6"/>',
    'clock': '<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2.5"/>',
    'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
    'close': '<path d="M6 6l12 12M18 6 6 18"/>',
    'check': '<path d="m5 12.5 4.5 4.5L19.5 7"/>',
    'info': '<circle cx="12" cy="12" r="9.5"/><path d="M12 8h.01M11 12h1v5h1"/>',
    'flame': '<path d="M12 22c4 0 7-2.7 7-6.8 0-4.6-4-6.7-4.6-11.2C11.3 6 9.6 8.6 10 11.5 8.6 11 7.8 9.6 7.6 8.4 5.8 10 5 12.4 5 15.2 5 19.3 8 22 12 22z"/><path d="M12 22c-1.8 0-3-1.3-3-3 0-2 1.6-3 2.4-4.8C13 15.6 15 16.9 15 19c0 1.7-1.2 3-3 3z"/>',
    'drop': '<path d="M12 2.8s6.5 7 6.5 11.7a6.5 6.5 0 0 1-13 0C5.5 9.8 12 2.8 12 2.8z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    'wind': '<path d="M3 8h10.5a3 3 0 1 0-3-3"/><path d="M3 12h15.5a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
    'snow': '<path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5"/><path d="m9 4 3 2.5L15 4M9 20l3-2.5 3 2.5"/>',
    'sun': '<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/>',
    'pump': '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="3.5"/><path d="M9 8.5v7M5.5 12h7M15.5 9h3M15.5 12h3M15.5 15h3"/>',
    'wrench': '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.6 2.6l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    'euro': '<path d="M18 6.5A7 7 0 1 0 18 17.5"/><path d="M4 10h10M4 14h10"/>',
    'home': '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
    'award': '<circle cx="12" cy="9" r="6"/><path d="m8.5 14 -1.5 7.5 5-2.5 5 2.5-1.5-7.5"/>',
    'handshake': '<path d="m11 17 2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2.8 2.8 0 0 0-4 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a5 5 0 0 1 6.1-.7l.5.3a4 4 0 0 0 2.8.5L21 7"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1.4 1.4 0 0 0 2-2"/><path d="M3 4h8"/>',
    'smile': '<circle cx="12" cy="12" r="9.5"/><path d="M8 14.5a5 5 0 0 0 8 0M9 9.5h.01M15 9.5h.01"/>',
    'user': '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    'list': '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    'building': '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2"/>',
    'map': '<path d="m9 4-6 2.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
    'lock': '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
    'moon': '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
    'send': '<path d="M21.5 2.5 10.5 13.5"/><path d="M21.5 2.5 14.5 21.5l-4-8-8-4z"/>',
    'leaf': '<path d="M5 21c0-9 6-15.5 15-16-1 9-7 15-15 16z"/><path d="M5 21 13 13"/>',
}


def icon(name, cls=''):
    return f'<svg class="icon {cls}" viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>'


def roll(text):
    """Buchstaben-Rollen beim Hover (Effekt aus Casa Momo)."""
    return f'<span class="roll"><span data-text="{e(text)}">{e(text)}</span></span>'


def img(src, alt, w, h, cls='', lazy=True, extra=''):
    loading = 'loading="lazy" decoding="async"' if lazy else 'fetchpriority="high"'
    return f'<img src="{src}" alt="{e(alt)}" width="{w}" height="{h}" {loading} class="{cls}"{extra}>'


IMG = {  # Pfad: (Breite, Höhe)
    'solar-dach': (1800, 1200), 'kontakt-plan': (2000, 1334), 'kundendienst-berge': (2000, 1126),
    'leistungen-werkzeug': (1000, 667), 'job-heizung-monteur': (1000, 664), 'job-heizungsraum': (1000, 668),
    'job-fussbodenheizung': (1000, 633), 'job-installateur': (1000, 667), 'job-service': (1000, 667),
    'sanitaer-bad': (1024, 983), 'klimaanlage': (1024, 671), 'heizung-ecovit': (570, 672),
    'waermepumpe-arotherm': (570, 672), 'lueftung-vallox': (528, 315),
    'cut-erde': (670, 322),
}


def pic(name, alt, cls='', lazy=True, extra=''):
    w, h = IMG[name]
    return img(f'/img/{name}.webp', alt, w, h, cls, lazy, extra)


# ---------------------------------------------------------------------------
# Inhalte (vom Original übernommen, offensichtliche Tippfehler korrigiert)
# ---------------------------------------------------------------------------
SERVICES = [
    {
        'slug': 'heizung', 'name': 'Heizung', 'icon': 'flame', 'img': 'heizung-ecovit',
        'alt': 'Vaillant Gas-Brennwertkessel ecoVIT exclusiv',
        'cap': 'Heizung – Bild von Vaillant – Gas-Brennwertkessel ecoVIT exclusiv',
        'short': 'Vor der Neuinstallation oder der Sanierung einer existierenden Heizungsanlage beraten wir Sie umfassend und fachlich versiert.',
        'body': '''
<p class="lead">Vor der Neuinstallation oder der Sanierung einer existierenden Heizungsanlage beraten wir Sie umfassend und fachlich versiert. So können Sie schon während der Planungsphase die Höhe der zu erwartenden Investitions- und Betriebskosten mitbestimmen.</p>
<p>Mit der Energieeinsparverordnung (EnEV) schreibt der Gesetzgeber bautechnische Anforderungen zur effizienten Energienutzung vor. Wir empfehlen deshalb moderne, energiesparende Heizungsanlagen, z.&nbsp;B. Wärmepumpen oder Solaranlagen, bzw. Kombinationslösungen aus klassischer und moderner Wärmeversorgung. Moderne Heizungsanlagen sind umweltverträglicher und kosteneffizienter, da sie Sonnenenergie und Erdwärme nutzen.</p>
<p>Neben Neuinstallationen nimmt der Austausch alter Wärmeerzeuger durch neue moderne und effiziente Anlagenkomponenten einen immer höheren Stellenwert ein.</p>
<p class="highlight">{check} Als autorisierter Partner des Unternehmens Vaillant können wir Ihnen Anlagen mit ausgereifter Technik und geprüfter Qualität bereitstellen.</p>''',
    },
    {
        'slug': 'solaranlagen', 'name': 'Solaranlagen', 'icon': 'sun', 'img': 'solar-dach',
        'alt': 'Solaranlage auf einem roten Ziegeldach',
        'cap': 'Solaranlagen – Bild von Florian Methe auf pixelio.de',
        'short': 'Solaranlagen zählen zu den umweltverträglichsten Möglichkeiten der Wärmeversorgung.',
        'body': '''
<p class="lead">Solaranlagen zählen zu den umweltverträglichsten Möglichkeiten der Wärmeversorgung. Selbst bei indirekter Sonnenstrahlung können moderne Solaranlagen ausreichend Energie gewinnen, um den jährlichen Energiebedarf zu rund 60&nbsp;% abzudecken.</p>
<div class="fact-row" data-reveal-group>
  <div class="fact" data-reveal><strong><span data-count="60">60</span>&nbsp;%</strong><span>des jährlichen Energiebedarfs können moderne Solaranlagen abdecken</span></div>
  <div class="fact" data-reveal><strong><span data-count="1000">1.000</span>&nbsp;kg</strong><span>weniger CO<sub>2</sub>-Ausstoß pro Jahr – schon mit einer nur 6&nbsp;qm großen Solaranlage</span></div>
</div>
<p>Zusätzlich senkt eine nur 6 qm große Solaranlage den jährlichen CO<sub>2</sub>-Ausstoß um bis zu 1.000 kg.</p>
<p>Solaranlagen werden in Deutschland durch das Erneuerbare-Energien-Gesetz (EEG) gefördert. Die Installation von Solaranlagen zur Energiegewinnung ist damit umweltverträglich und kostensparend zugleich.</p>''',
    },
    {
        'slug': 'waermepumpen', 'name': 'Wärmepumpen', 'icon': 'pump', 'img': 'waermepumpe-arotherm',
        'alt': 'Vaillant Luft/Wasser-Wärmepumpe aroTHERM vor einer Hauswand',
        'cap': 'Wärmepumpen – Bild von Vaillant – Luft/Wasser-Wärmepumpe aroTHERM',
        'short': 'Wärmepumpen nutzen regenerative Energie aus der Luft, dem Grundwasser und dem Erdreich.',
        'body': '''
<p class="lead">Wärmepumpen nutzen regenerative Energie aus der Luft, dem Grundwasser und dem Erdreich. Effizienz und Zuverlässigkeit von Wärmepumpen hängen von ihrer Nutzung ab, deshalb ist sorgfältige Planung und fachgerechte Installation wesentlich.</p>
<div class="type-cards" data-reveal-group>
  <article class="type-card" data-reveal data-tilt><span class="type-card__icon">{wind}</span><h3>Luft-Wasser-Wärmepumpe</h3><p>Die Energie der Außenluft wird zur Erwärmung von Wasser genutzt. Die Wärmepumpe kann der Luft bis zu einer Temperatur von -20° Celsius Heizenergie entziehen.</p></article>
  <article class="type-card" data-reveal data-tilt><span class="type-card__icon">{drop}</span><h3>Wasser-Wasser-Wärmepumpe</h3><p>Die Wärmepumpe gewinnt Heizenergie aus dem Grundwasser. Voraussetzung ist eine ausreichende Menge und Qualität des Grundwassers.</p></article>
  <article class="type-card" data-reveal data-tilt><span class="type-card__icon">{leaf}</span><h3>Sole-Wasser-Wärmepumpen</h3><p>In dieser Variante wird die Energie des Erdreiches über Erdwärmekollektoren oder Erdsonden nutzbar gemacht.</p></article>
</div>''',
    },
    {
        'slug': 'sanitaer', 'name': 'Sanitär', 'icon': 'drop', 'img': 'sanitaer-bad',
        'alt': 'Modernes Badezimmer mit freistehender Badewanne',
        'cap': 'Sanitär – Bild von Chastity Cortijo auf Unsplash',
        'short': 'Das Badezimmer ist heute eine Oase der Entspannung und des Wohlfühlens. Gemeinsam mit Ihnen planen und realisieren wir Ihr Traumbad.',
        'body': '''
<h2 class="h3">Badezimmer</h2>
<p class="lead">Das Badezimmer ist heute eine Oase der Entspannung und des Wohlfühlens. Aus täglicher Hygiene wird Wellness in den eigenen vier Wänden.</p>
<p>Gemeinsam mit Ihnen planen und realisieren wir Ihr Traumbad. Ein Dampfbad in der Dusche? Ein Whirlpool? Eine Sauna?</p>
<p>Wir orientieren uns an aktuellen Trends und fachgerechter Ausführung gleichermaßen, damit Sie auch in vielen Jahren noch Freude an Ihrem Badezimmer haben.</p>
<h2 class="h3">Technische Anlagen</h2>
<p>Wenn der Grundwasserspiegel zu hoch ist oder Regen- bzw. Schmelzwasser aufgrund eines zu niedrigen Gefälles nicht abfließen kann, ist es erforderlich, Hebeanlagen und Rückstauverschlüsse in Gebäuden zu installieren. Andernfalls kommt es dazu, dass Abwässer in der Rohrinstallation aufsteigen, weil sie nicht ungehindert abfließen können. Daher ist es ratsam, diese Eventualitäten in die Planung von haustechnischen Anlagen einzubeziehen. Vereinbaren Sie einen Termin mit uns, um zu prüfen, ob die Installation oder die Sanierung bestehender Hebeanlagen und Rückstauverschlüsse notwendig ist.</p>
<p>Genauso wie die Abwasseranlage muss auch die Wasserversorgung eines Gebäudes einwandfrei funktionieren. Vor allem der regional unterschiedliche Härtegrad des Wassers sollte berücksichtigt werden. „Hartes“ Wasser verkürzt die Lebensdauer von Installationen durch Kalkablagerungen in den Zu- und Ableitungen. Diesem Problem kann mit einer Enthärtungsanlage begegnet werden. Wir beraten Sie gern zu den verschiedenen Möglichkeiten der Wasserenthärtung und installieren und warten Enthärtungsanlagen.</p>''',
    },
    {
        'slug': 'be-entlueftung', 'name': 'Be- und Entlüftung', 'icon': 'wind', 'img': 'lueftung-vallox',
        'alt': 'Dezentrales Lüftungsgerät von Vallox an der Wand',
        'cap': 'Be- und Entlüftung – Bild von Vallox – dezentrale Lüftung',
        'short': 'Eine kontrollierte Wohnraum-Be- und -Entlüftung schafft ein angenehmes Raumklima und schützt die eigenen vier Wände.',
        'body': '''
<h2 class="h3">Be-/Entlüftung</h2>
<p class="lead">Eine kontrollierte Wohnraum-Be- und -Entlüftung, ob zentral im Neubau oder dezentral im Altbau, sorgt für ein angenehmes Raumklima und schützt die eigenen vier Wände.</p>
<div class="fact-row" data-reveal-group>
  <div class="fact" data-reveal><strong>{home} Neubau</strong><span>zentrale Lüftungsanlage</span></div>
  <div class="fact" data-reveal><strong>{building} Altbau</strong><span>dezentrale Lüftung</span></div>
</div>''',
    },
    {
        'slug': 'klimaanlagen', 'name': 'Klimaanlagen', 'icon': 'snow', 'img': 'klimaanlage',
        'alt': 'Vaillant Klimagerät climaVair exclusive an der Wand eines Wohnraums',
        'cap': 'Klimaanlagen – Bild Vaillant – Klimagerät climaVair exclusive',
        'short': 'Sowohl in gewerblichen als auch in öffentlichen oder privaten Gebäuden sorgen Klimaanlagen für eine angenehme Raumatmosphäre.',
        'body': '''
<p class="lead">Sowohl in gewerblichen als auch in öffentlichen oder privaten Gebäuden sorgen Klimaanlagen für eine angenehme Raumatmosphäre.</p>
<p>Wir informieren Sie gern über verschiedene Varianten der Gebäudeklimatisierung und setzen die für Sie am besten geeignete Lösung fachmännisch um.</p>''',
    },
]
SVC = {s['slug']: s for s in SERVICES}
# Reihenfolge der Kacheln auf "Leistungen" (wie im Original)
SERVICE_CARD_ORDER = ['waermepumpen', 'sanitaer', 'be-entlueftung', 'klimaanlagen', 'heizung', 'solaranlagen']

REFERENCES = [
    ('250', 'Wohnungen im Ostseebad Nienhagen', 'Ostsee'),
    ('', 'Zahlreiche Wohn- und Geschäftshäuser', 'Region'),
    ('125', 'Reethäuser in Ferienhaussiedlungen in Zierow, Groß Schwansee und Stove', 'Ostsee'),
    ('167', 'Wohnungen in Mehrfamilienhäusern in Malmö, Schweden', 'Schweden'),
    ('169', 'Studentenwohnungen in Roskilde, Dänemark', 'Dänemark'),
    ('', 'Neu- und Umbau von Einkaufsmärkten', 'Gewerbe'),
    ('', 'Neubau der Wellness-Oase auf dem Campingplatz im Ostseebad Kühlungsborn', 'Ostsee'),
    ('', 'Ferienparks im Ostseebad Rerik und in Börgerende', 'Ostsee'),
    ('250', 'Wohneinheiten und mehr in Wohnparks in Hamburg Allermöhe, Langenhorn und Kirchwerder', 'Hamburg'),
    ('105', 'Wohneinheiten in einem Mehrfamilienhaus mit Tiefgarage im Petriviertel Rostock', 'Rostock'),
]
# Originalwortlaut der Referenzliste (wird zusätzlich vollständig ausgegeben)
REFERENCES_ORIGINAL = [
    '250 Wohnungen im Ostseebad Nienhagen',
    'Zahlreiche Wohn- und Geschäftshäuser',
    '125 Reethäuser in Ferienhaussiedlungen in Zierow, Groß Schwansee und Stove',
    'Mehrfamilienhäuser mit 167 Wohnungen in Malmö, Schweden',
    '169 Studentenwohnungen in Roskilde, Dänemark',
    'Neu- und Umbau von Einkaufsmärkten',
    'Neubau der Wellness-Oase auf dem Campingplatz im Ostseebad Kühlungsborn',
    'Ferienparks im Ostseebad Rerik und in Börgerende',
    'Wohnparks mit mehr als 250 Wohneinheiten in Hamburg Allermöhe, Langenhorn, Kirchwerder',
    'Mehrfamilienhaus mit Tiefgarage und 105 Wohneinheiten im Petriviertel Rostock',
]
PLACES = ['Nienhagen', 'Zierow', 'Groß Schwansee', 'Stove', 'Malmö', 'Roskilde', 'Kühlungsborn', 'Rerik',
          'Börgerende', 'Hamburg', 'Rostock', 'Bargeshagen']
PARTNERS = [('vaillant', 'Vaillant', 100, 25), ('viega', 'Viega', 100, 85), ('kessel', 'Kessel', 100, 18),
            ('gruenbeck', 'Grünbeck', 100, 26), ('hansgrohe', 'hansgrohe', 100, 15), ('geberit', 'Geberit', 100, 14)]

JOB_INTRO = 'Für die Installationsarbeiten kleiner und mittlerer Bauvorhaben suchen wir zum nächstmöglichen Zeitpunkt'
JOBS = [
    {
        'slug': 'installateur', 'title': 'Heizungs- & Sanitär\u00adinstallateure (m/w/d)', 'list': 'Installateur Heizung/Sanitär (m/w/d)',
        'short': 'Installateur', 'img': 'job-installateur', 'alt': 'Installateur verschraubt Rohre an einer Heizungsanlage', 'sub': '',
        'profil': ['abgeschlossene technische Ausbildung zum Anlagenmechaniker HKLS (m/w/d), Heizungsbauer (m/w/d), Installateur (m/w/d) oder eine einschlägige, mehrjährige vergleichbare Berufserfahrung in der HKLS-Gebäudetechnik',
                   'fundiertes technisches Know-how im Bereich HKLS', 'Sicheres und freundliches Auftreten'],
        'aufgaben': ['Arbeiten nach Plänen', 'Installation, Wartung und Instand­haltung', 'Betreuung und Pflege'],
    },
    {
        'slug': 'monteur', 'title': 'Service Monteure (m/w/d)', 'list': 'Service Monteure (m/w/d)',
        'short': 'Service Monteur', 'img': 'job-heizung-monteur', 'alt': 'Monteur arbeitet an einer Heizungspumpe', 'sub': '',
        'profil': ['abgeschlossene technische Ausbildung zum Anlagenmechaniker HKLS (m/w/d), Heizungsbauer (m/w/d), Installateur (m/w/d) oder eine einschlägige, mehrjährige vergleichbare Berufserfahrung in der HKLS-Gebäudetechnik',
                   'fundiertes technisches Know-how im Bereich HKLS', 'Sicheres und freundliches Auftreten', 'Führerschein Klasse B'],
        'aufgaben': ['Arbeiten nach Plänen', 'Montage von Heizungs- und Sanitäranlagen',
                     'Inspektions-, Wartungs- und Instandsetzungsarbeiten an technischen Anlagen', 'Behebung von Störungen und Optimierung'],
    },
    {
        'slug': 'buero', 'title': 'Bürokraft (m/w/d)', 'list': 'Bürokraft (m/w/d)',
        'short': 'Bürokraft', 'img': 'kontakt-plan', 'alt': 'Bauplan mit Bleistift und Lineal', 'sub': 'für unser Büro in Bargeshagen',
        'profil': ['abgeschlossene Ausbildung im Bürobereich oder mehrjährige vergleichbare Berufserfahrung', 'Sicheres und freundliches Auftreten'],
        'aufgaben': ['Alles was bei uns im Büro so anfällt', 'Kundenbetreuung', 'Buchhaltung, Ordnen, Sortieren'],
    },
]
BENEFITS = [
    ('euro', 'Übertariflich'),
    ('home', 'regionale Baustellen – jeden Abend zu Hause'),
    ('award', 'Leistungsprämie am Ende des Jahres'),
    ('handshake', 'Arbeiten auf Augenhöhe'),
    ('smile', 'Super Betriebsklima'),
]
DONE_LIST = ['Neu- und Umbau von Einkaufsmärkten', 'Geschäftshäuser, Mehrfamilienhäuser, Reethäuser', 'Ferien- und Wohnparks',
             'Wärmepumpen', 'Brennstoffzellen', 'und vieles mehr ...']
JOB_PICS = [('job-installateur', 'Installateur an einer Heizungsanlage'), ('job-heizung-monteur', 'Monteur an einer Heizungspumpe'),
            ('job-heizungsraum', 'Moderner Heizungsraum mit Rohrleitungen'), ('job-fussbodenheizung', 'Verlegte Fußbodenheizung mit Heizkreisverteiler'),
            ('job-service', 'Servicetechniker repariert einen Wasseranschluss')]
ABOUT_JOB = [
    'Schön, dass du uns gefunden hast! Wir sind ein erfahrenes Team von Fachleuten, das sich auf die Planung, Installation und Wartung von Heizungs-, Lüftungs- und Sanitäranlagen spezialisiert hat. Unser Ziel ist es, unseren Kunden hochwertige und zuverlässige Lösungen für ihre individuellen Bedürfnisse zu bieten.',
    'Seit 1994 sind wir in der Branche tätig und haben uns einen exzellenten Ruf erarbeitet. Unsere Kunden schätzen unsere professionelle Arbeitsweise, unsere Zuverlässigkeit und unser Engagement für erstklassigen Service. Wir arbeiten eng mit unseren Kunden zusammen, um maßgeschneiderte Lösungen zu entwickeln, die ihren Anforderungen entsprechen und gleichzeitig energieeffizient und kosteneffektiv sind.',
]

NAV = [('/', 'Startseite', 'home'), ('/ueber-uns/', 'Über uns', 'ueber-uns'), ('/leistungen/', 'Leistungen', 'leistungen'),
       ('/referenzen/', 'Referenzen', 'referenzen'), ('/jobs/', 'Jobs', 'jobs'), ('/kontakt/', 'Kontakt', 'kontakt')]


def fill(s):
    return s.format(check=icon('check'), wind=icon('wind'), drop=icon('drop'), leaf=icon('leaf'),
                    home=icon('home'), building=icon('building'))


# ---------------------------------------------------------------------------
# Rahmen: Kopf, Fuß, Seite
# ---------------------------------------------------------------------------
def header(current):
    links = []
    for href, label, key in NAV:
        cur = ' aria-current="page"' if key == current else ''
        if key == 'leistungen':
            sub = ''.join(f'<li><a href="/leistungen/{s["slug"]}/">{icon(s["icon"])}<span>{e(s["name"])}</span></a></li>' for s in SERVICES)
            links.append(f'''<li class="has-sub"><a href="{href}"{cur}>{roll(label)}{icon('down', 'sub-caret')}</a>
            <div class="subnav"><ul>{sub}</ul><a class="subnav__all" href="/leistungen/">Alle Leistungen ansehen {icon('right')}</a></div></li>''')
        elif key == 'jobs':
            links.append(f'<li><a href="{href}"{cur}>{roll(label)}<span class="nav__badge" aria-label="3 offene Stellen">3</span></a></li>')
        else:
            links.append(f'<li><a href="{href}"{cur}>{roll(label)}</a></li>')
    mob = ''.join(f'<li><a class="mobile-menu__link" style="--i:{i}" href="{h}"{" aria-current=page" if k == current else ""}>{e(l)}</a></li>' for i, (h, l, k) in enumerate(NAV))
    msub = ''.join(f'<li><a href="/leistungen/{s["slug"]}/">{e(s["name"])}</a></li>' for s in SERVICES)
    return f'''<a class="skip-link" href="#main">Zum Inhalt springen</a>
<div class="demo-bar" role="note"><strong>Entwurf / Demo</strong> – unverbindlicher Vorschlag für eine neue Website der {FIRMA}. Inhalte vom aktuellen Webauftritt übernommen.</div>
<div class="progress" aria-hidden="true"><div class="progress__bar"></div></div>
<div class="topbar">
  <div class="wrap topbar__inner">
    <a href="{MAPS}" target="_blank" rel="noopener">{icon('pin')} {STREET}, {CITY}</a>
    <span>{icon('clock')} Mo – Do 07:00 – 16:30 Uhr · Fr 07:00 – 14:30 Uhr</span>
    <a href="mailto:{EMAIL}">{icon('mail')} {EMAIL}</a>
  </div>
</div>
<header class="site-header">
  <div class="wrap site-header__inner">
    <a class="logo" href="/" aria-label="{FIRMA} – zur Startseite"><img src="/img/logo-jordan.webp" alt="JORDAN Haustechnik GmbH" width="560" height="432"></a>
    <nav class="nav" aria-label="Hauptmenü">
      <ul class="nav__links">{''.join(links)}</ul>
    </nav>
    <a class="btn btn--red btn--header" href="tel:{PHONE_TEL}">{icon('phone')}<span><span class="btn__label-long">Jetzt anrufen: </span>{PHONE}</span></a>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mobile-menu">{icon('menu')}<span data-toggle-label>Menü</span></button>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <ul>{mob}</ul>
  <div class="mobile-menu__sub"><p>Leistungen</p><ul>{msub}</ul></div>
  <div class="mobile-menu__contact">
    <a href="tel:{PHONE_TEL}">{icon('phone')} {PHONE}</a>
    <a href="mailto:{EMAIL}">{icon('mail')} {EMAIL}</a>
  </div>
</div>'''


def footer():
    svc = ''.join(f'<li><a href="/leistungen/{s["slug"]}/">{e(s["name"])}</a></li>' for s in SERVICES)
    return f'''<footer class="site-footer">
  <div class="wrap">
    <div class="footer__cta" data-reveal-group>
      <h2 class="split" data-reveal>Wir beraten Sie <em>gern.</em></h2>
      <div class="btn-row" data-reveal>
        <a class="btn btn--red" href="tel:{PHONE_TEL}">{icon('phone')} {PHONE}</a>
        <a class="btn btn--ghost" href="/kontakt/">{roll('Anfrage senden')} {icon('arrow', 'icon--arrow')}</a>
      </div>
    </div>
    <div class="footer__grid">
      <div class="footer__col footer__intro">
        <img class="footer__logo" src="/img/logo-jordan.webp" alt="" width="560" height="432" loading="lazy">
        <p>Ihr kompetenter und verlässlicher Partner für Heizung, Sanitär und Lüftung – seit 1994.</p>
      </div>
      <div class="footer__col">
        <h2>Adresse</h2>
        <address>{FIRMA}<br>{STREET}<br>{CITY}</address>
        <ul>
          <li><a href="tel:{PHONE_TEL}">{icon('phone')} {PHONE}</a></li>
          <li><a href="mailto:{EMAIL}">{icon('mail')} {EMAIL}</a></li>
          <li><a href="{MAPS}" target="_blank" rel="noopener">{icon('map')} Route planen</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h2>Leistungen</h2>
        <ul>{svc}</ul>
      </div>
      <div class="footer__col">
        <h2>Links</h2>
        <ul>
          <li><a href="/">Startseite</a></li>
          <li><a href="/ueber-uns/">Über uns</a></li>
          <li><a href="/referenzen/">Referenzen</a></li>
          <li><a href="/jobs/">Jobs <span class="nav__badge">3</span></a></li>
          <li><a href="/kundendienst/">Kundendienst</a></li>
          <li><a href="/kontakt/">Kontakt</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__word" aria-hidden="true"><span>J</span><span>O</span><span>R</span><span>D</span><span>A</span><span>N</span></div>
    <div class="footer__bottom">
      <p>© <span data-year>2025</span> {FIRMA} · Webdesign: Timi</p>
      <ul><li><a href="/impressum/">Impressum</a></li><li><a href="/datenschutz/">Datenschutzerklärung</a></li></ul>
    </div>
  </div>
</footer>
<div class="action-bar" aria-label="Schnellkontakt">
  <a class="btn btn--red" href="tel:{PHONE_TEL}">{icon('phone')} Anrufen</a>
  <a class="btn btn--light" href="/kontakt/">{icon('mail')} Anfrage</a>
</div>
<button class="to-top" type="button" aria-label="Nach oben">
  <svg class="to-top__ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26"/></svg>
  {icon('up')}
</button>'''


def relativize(doc, path):
    """Macht alle internen Links relativ (../), damit sie überall funktionieren:
    auf Netlify, auf jedem anderen Server und beim direkten Öffnen der Dateien.
    Die 404-Seite behält absolute Pfade, weil Netlify sie unter beliebigen Adressen zeigt."""
    if path == '/404':
        return doc
    depth = len([p for p in path.strip('/').split('/') if p])
    prefix = '../' * depth

    def fix(m):
        attr, target = m.group(1), m.group(2)
        if target == '':
            return f'{attr}="{prefix or "./"}"'
        return f'{attr}="{prefix}{target}"'
    return re.sub(r'\b(href|src|action)="/(?!/)([^"]*)"', fix, doc)


def page(path, title, desc, body, current='', extra_head='', loader=False):
    out = os.path.join(SITE, '404.html') if path == '/404' else os.path.join(SITE, path.strip('/'), 'index.html')
    full_title = f'{title} – JORDAN Haustechnik Bargeshagen' if path != '/' else 'JORDAN Haustechnik Bargeshagen – Heizung, Sanitär, Lüftung seit 1994'
    loader_html = f'''<div class="loader" aria-hidden="true">
  <div class="loader__logo">{''.join(f'<span style="--i:{i}">{c}</span>' for i, c in enumerate('JORDAN'))}</div>
  <div class="loader__sub">Haustechnik · seit 1994</div>
  <div class="loader__line"><i></i></div>
  <div class="loader__count"><span data-loader-count>0</span>&nbsp;%</div>
</div>''' if loader else ''
    doc = f'''<!DOCTYPE html>
<html lang="de" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <!-- DEMO: Seite soll NICHT bei Google erscheinen. Vor dem Livegang entfernen! -->
  <meta name="robots" content="noindex, nofollow">
  <title>{e(full_title)}</title>
  <meta name="description" content="{e(desc)}">
  <meta name="theme-color" content="#0f1d2a">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{e(full_title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:image" content="/img/solar-dach.webp">
  <meta property="og:locale" content="de_DE">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/vendor/lenis.css">
  <link rel="stylesheet" href="/css/style.css">
  <script>
    (function (d) {{
      var c = 'js';
      if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {{
        c += ' motion';
        try {{ if ({'true' if loader else 'false'} && !sessionStorage.getItem('jordan-intro')) c += ' has-loader'; }} catch (e) {{}}
      }}
      d.documentElement.className = c;
    }})(document);
  </script>{extra_head}
</head>
<body>
{loader_html}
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
    doc = relativize(doc, path)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, 'w', encoding='utf-8') as f:
        f.write(doc)
    print('  ', os.path.relpath(out, SITE))


def breadcrumb(items):
    lis = ''.join(f'<li><a href="{h}">{e(t)}</a></li>' if h else f'<li aria-current="page">{e(t)}</li>' for h, t in items)
    return f'<nav aria-label="Brotkrumen"><ol class="breadcrumb">{lis}</ol></nav>'


def page_hero(title, crumbs, image, alt, lead='', eyebrow=''):
    """Seitenkopf mit Bild, Parallax und aufsteigendem Titel."""
    return f'''<section class="page-hero" data-parallax-host>
  <div class="page-hero__media" data-parallax="0.18">{pic(image, alt, lazy=False)}</div>
  <div class="wrap page-hero__inner">
    {breadcrumb(crumbs)}
    {f'<p class="eyebrow eyebrow--light">{e(eyebrow)}</p>' if eyebrow else ''}
    <h1 class="split">{title}</h1>
    {f'<p class="page-hero__lead" data-reveal>{lead}</p>' if lead else ''}
  </div>
</section>'''


def page_head(title, crumbs, lead='', eyebrow=''):
    return f'''<section class="page-head">
  <div class="wrap">
    {breadcrumb(crumbs)}
    {f'<p class="eyebrow">{e(eyebrow)}</p>' if eyebrow else ''}
    <h1 class="split">{title}</h1>
    {f'<p class="lead page-head__lead" data-reveal>{lead}</p>' if lead else ''}
  </div>
</section>'''


def service_card(s, i=0):
    return f'''<a class="svc-card" href="/leistungen/{s["slug"]}/" data-reveal data-tilt style="--i:{i}">
  <div class="svc-card__img">{pic(s["img"], s["alt"])}<span class="svc-card__icon">{icon(s["icon"])}</span></div>
  <div class="svc-card__body">
    <h3 class="svc-card__title">{e(s["name"])}<span class="svc-card__go">{icon('arrow')}</span></h3>
    <p>{e(s["short"])}</p>
    <span class="svc-card__more">Mehr erfahren {icon('right')}</span>
  </div>
</a>'''


def service_grid(order=None):
    order = order or SERVICE_CARD_ORDER
    return '<div class="svc-grid" data-reveal-group>' + ''.join(service_card(SVC[k], i) for i, k in enumerate(order)) + '</div>'


def hours_block(phone=PHONE, dark=False):
    rows = ''.join(f'<tr><th scope="row">{d}</th><td>{t}</td></tr>' for d, t in HOURS)
    return f'''<div class="hours{' hours--dark' if dark else ''}">
  <h3>{icon('clock')} Unsere Geschäftszeiten</h3>
  <table>{rows}</table>
  <a class="hours__phone" href="tel:{PHONE_TEL}">{icon('phone')} <span><small>Telefon</small>{phone}</span></a>
  <p class="hours__note">Weitere Termine können auf Anfrage vereinbart werden.</p>
</div>'''


def partners():
    logos = ''.join(f'<li><img src="/img/partner/{k}.webp" alt="{e(n)}" width="{w}" height="{h}" loading="lazy"></li>' for k, n, w, h in PARTNERS)
    names = ''.join(f'<span class="marquee__item">{e(n)} <i>●</i></span>' for _, n, _, _ in PARTNERS)
    return f'''<section class="section section--white partners">
  <div class="wrap section-intro section-intro--center" data-reveal-group>
    <p class="eyebrow" data-reveal>Starke Marken</p>
    <h2 class="split">Unsere Partner</h2>
    <p class="lead" data-reveal>Seit Jahren arbeiten wir mit zuverlässigen Unternehmen zusammen, um Ihnen die höchstmögliche Qualität und Professionalität zu gewährleisten.</p>
  </div>
  <div class="marquee" aria-hidden="true"><div class="marquee__track">{names}{names}</div></div>
  <div class="wrap"><ul class="partner-logos" data-reveal-group>{logos}</ul></div>
</section>'''


def cta_contact(title='Nehmen Sie direkt mit uns <em>Kontakt</em> auf.', text=''):
    return f'''<section class="section cta">
  <div class="wrap"><div class="cta__box" data-reveal-group>
    <div>
      <h2 class="split">{title}</h2>
      {f'<p class="lead" data-reveal>{text}</p>' if text else ''}
    </div>
    <div class="cta__actions" data-reveal>
      <a class="cta__phone" href="tel:{PHONE_TEL}">{icon('phone')}<span><small>Rufen Sie uns an</small>{PHONE}</span></a>
      <a class="btn btn--red" href="/kontakt/">{roll('Kontakt')} {icon('arrow', 'icon--arrow')}</a>
    </div>
  </div></div>
</section>'''


# ---------------------------------------------------------------------------
# Startseite
# ---------------------------------------------------------------------------
def build_home():
    words = ['Heizung', 'Sanitär', 'Lüftung']
    big = ''.join(
        f'<span class="hero__line"><span class="hero__word">{"".join(f"<span style=--i:{j + k * 3}>{c}</span>" for j, c in enumerate(w))}</span>'
        f'{"<span class=hero__dash aria-hidden=true>–</span>" if k < 2 else ""}</span>'
        for k, w in enumerate(words))
    stage_slides = [
        ('heizung', 'Heizung', 'flame', 'Vor der Neuinstallation oder der Sanierung einer existierenden Heizungsanlage beraten wir Sie umfassend und fachlich versiert.'),
        ('sanitaer', 'Sanitär', 'drop', 'Das Badezimmer ist heute eine Oase der Entspannung und des Wohlfühlens. Aus täglicher Hygiene wird Wellness in den eigenen vier Wänden.'),
        ('be-entlueftung', 'Lüftung', 'wind', 'Eine kontrollierte Wohnraum-Be- und -Entlüftung, ob zentral im Neubau oder dezentral im Altbau, sorgt für ein angenehmes Raumklima.'),
    ]
    slides = ''.join(f'''<div class="stage__slide">
      <div class="wrap stage__grid">
        <div class="stage__num">0{i + 1}</div>
        <div>
          <svg class="stage__icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke-width="1.1">{ICONS[ic]}</svg>
          <h3 class="stage__title"><span>{t}</span></h3>
          <p class="stage__text" data-st>{e(txt)}</p>
          <p data-st><a class="btn btn--light" href="/leistungen/{slug}/">{roll('Mehr zu ' + SVC[slug]['name'])} {icon('arrow', 'icon--arrow')}</a></p>
        </div>
      </div>
    </div>''' for i, (slug, t, ic, txt) in enumerate(stage_slides))
    rows_a = ''.join(f'<span>{e(p)} <em>·</em></span>' for p in PLACES)
    rows_b = ''.join(f'<span>{e(p)} <em>·</em></span>' for p in reversed(PLACES))
    jobs = ''.join(f'''<a class="job-pill" href="/{j['slug']}/" data-reveal>{icon('user')}<span>{e(j['list'])}</span>{icon('arrow', 'icon--arrow')}</a>''' for j in JOBS)

    body = f'''
<section class="hero" data-parallax-host>
  <div class="hero__media">{pic('solar-dach', 'Solaranlage auf einem Ziegeldach – Haustechnik von JORDAN', lazy=False)}</div>
  <div class="hero__content" data-hero-content>
    <p class="hero__eyebrow" data-hero style="--h:0">{icon('pin')} JORDAN Haustechnik GmbH · Bargeshagen · seit 1994</p>
    <h1 class="hero__title" aria-label="Heizung – Sanitär – Lüftung">{big}</h1>
    <div class="hero__bottom">
      <p class="hero__tagline" data-hero style="--h:1">Unser Portfolio umfasst im Kern die Bereiche Heizung, Sanitär und Lüftung. Maßgeschneiderte Lösungen, nachhaltige und kosteneffiziente Technik sowie hohe Kundenzufriedenheit sind unsere Prioritäten.</p>
      <div class="hero__actions" data-hero style="--h:2">
        <a class="btn btn--red" href="/leistungen/">{roll('Unsere Leistungen')} {icon('arrow', 'icon--arrow')}</a>
        <a class="btn btn--glass" href="/kontakt/">{roll('Kontakt')}</a>
        <a class="hero__phone" href="tel:{PHONE_TEL}">{icon('phone')}<span><small>Jetzt anrufen!</small>{PHONE}</span></a>
      </div>
    </div>
  </div>
  <a class="hero__scroll" href="#start" aria-label="Weiter nach unten">{icon('down')}</a>
</section>

<section class="section section--white" id="start">
  <div class="wrap split-2">
    <div>
      <p class="eyebrow" data-reveal>Nachhaltig planen – Kosten sparen</p>
      <h2 class="split">Nachhaltigkeit &amp; <em>Kosteneffizienz</em></h2>
    </div>
    <p class="statement" data-wordfill>Sorgfältige Planung und die Nutzung innovativer Technik spart Kosten. Wir empfehlen deshalb die Installation von Heizungen mit Solaranlagen, Hausanschluss-Stationen, Wärmepumpen und Lüftungsanlagen mit Wärmerückgewinnung. Wir beraten Sie gern zu den verschiedenen Möglichkeiten, aktuellen Standards und Fördermöglichkeiten durch den Staat.</p>
  </div>
</section>

<section class="section section--paper">
  <div class="wrap">
    <div class="section-intro" data-reveal-group>
      <p class="eyebrow" data-reveal>Über JORDAN Haustechnik</p>
      <h2 class="split">Kompetenz &amp; <em>Verlässlichkeit</em></h2>
    </div>
    <div class="split-2 split-2--text" data-reveal-group>
      <p class="lead" data-reveal>Die JORDAN Haustechnik GmbH steht Ihnen seit 1994 als kompetenter und verlässlicher Partner bei der Planung, Realisierung und Wartung von haustechnischen Anlagen zur Seite.</p>
      <p data-reveal>Wir arbeiten eng mit Handwerksbetrieben der Region zusammen. Dadurch können wir die komplette Realisierung von Projekten, einschließlich aller Nebengewerke, aus einer Hand anbieten.</p>
    </div>
    <div class="stats" data-reveal-group>
      <div class="stat" data-reveal><div class="stat__num"><span data-count="1994" data-plain>1994</span></div><div class="stat__label">Seit 1994 Ihr Partner für Haustechnik</div></div>
      <div class="stat" data-reveal><div class="stat__num"><span data-count="250">250</span></div><div class="stat__label">Wohnungen im Ostseebad Nienhagen</div></div>
      <div class="stat" data-reveal><div class="stat__num"><span data-count="125">125</span></div><div class="stat__label">Reethäuser in Ferienhaussiedlungen</div></div>
    </div>
  </div>
</section>

<section class="floating section--paper" data-parallax-host>
  <div class="float" style="left:2%;bottom:4%;width:clamp(140px,19vw,300px)" data-parallax="0.18" data-rot="1">{pic('cut-erde', '')}</div>
  <div class="float float--badge" style="right:8%;top:10%" data-parallax="0.45" data-rot="-1.4">{icon('flame')}</div>
  <div class="float float--badge" style="left:9%;top:12%" data-parallax="-0.3" data-rot="1.2">{icon('drop')}</div>
  <div class="float float--badge float--small" style="right:20%;bottom:16%" data-parallax="0.6" data-rot="-2">{icon('wind')}</div>
  <div class="float float--badge float--small" style="left:40%;top:6%" data-parallax="-0.5" data-rot="2">{icon('sun')}</div>
  <div class="float float--badge" style="right:5%;bottom:12%" data-parallax="0.25" data-rot="-0.8">{icon('snow')}</div>
  <div class="wrap floating__inner" data-reveal-group>
    <h2 class="floating__title split">Alles aus <em>einer Hand</em></h2>
    <p class="floating__quote" data-reveal>Unser Leistungsspektrum reicht von der Beratung und Planung über die Realisierung bis hin zur Wartung haustechnischer Anlagen.</p>
    <ol class="process" data-reveal>
      <li><span>01</span>Beratung</li><li><span>02</span>Planung</li><li><span>03</span>Realisierung</li><li><span>04</span>Wartung</li>
    </ol>
  </div>
</section>

<section class="section section--white">
  <div class="wrap">
    <div class="section-head">
      <div data-reveal-group>
        <p class="eyebrow" data-reveal>Was wir für Sie tun</p>
        <h2 class="split">Unsere Dienstleistungen</h2>
        <p class="lead section-head__text" data-reveal>Unser Leistungsspektrum reicht von der Beratung und Planung über die Realisierung bis hin zur Wartung haustechnischer Anlagen. Wir unterstützen unsere Partner und Kunden bei Sanierungsmaßnahmen sowie Neuinstallationen.</p>
      </div>
      <a class="btn btn--ghost" href="/leistungen/" data-reveal>{roll('Alle Leistungen')} {icon('arrow', 'icon--arrow')}</a>
    </div>
    {service_grid()}
  </div>
</section>

<section class="stage" data-stage aria-label="Heizung, Sanitär, Lüftung">
  <div class="wrap stage__intro" data-reveal-group>
    <p class="eyebrow eyebrow--light" data-reveal>Unser Kern</p>
    <h2 class="split">Heizung – Sanitär – Lüftung</h2>
  </div>
  <div class="stage__slides">
    {slides}
    <div class="stage__dots" aria-hidden="true"><span class="is-active"></span><span></span><span></span></div>
  </div>
</section>

<section class="bleed">
  <div class="bleed__frame" data-bleed>
    <div class="bleed__media">{pic('job-heizungsraum', 'Moderner Heizungsraum mit Rohrleitungen und Speichern')}</div>
    <div class="bleed__caption"><span class="chip">{icon('check')} Planung</span><span class="chip">{icon('check')} Realisierung</span><span class="chip">{icon('check')} Wartung</span></div>
  </div>
</section>

<section class="section section--dark service-desk" data-parallax-host>
  <div class="service-desk__bg" data-parallax="0.15">{pic('kundendienst-berge', '')}</div>
  <div class="wrap split-2">
    <div data-reveal-group>
      <p class="eyebrow eyebrow--light" data-reveal>Inspektion · Wartung · Reparatur</p>
      <h2 class="split">Unser <em>Kundendienst</em></h2>
      <p class="lead" data-reveal>Die JORDAN Haustechnik GmbH steht Ihnen für Inspektionen, Wartung, Instandhaltung und Reparaturen haustechnischer Anlagen in den Bereichen Heizung, Bad und Sanitär, Lüftung und Elektro unter folgender Rufnummer zur Verfügung.</p>
      <a class="btn btn--ghost" href="/kundendienst/" data-reveal>{roll('Zum Kundendienst')} {icon('arrow', 'icon--arrow')}</a>
    </div>
    <div data-reveal="scale">{hours_block(dark=True)}</div>
  </div>
</section>

<section class="section section--white refs-teaser">
  <div class="wrap section-intro section-intro--center" data-reveal-group>
    <p class="eyebrow" data-reveal>Von Rostock bis Roskilde</p>
    <h2 class="split">Unsere Referenzen</h2>
    <p class="lead" data-reveal>In diesen Objekten hat die JORDAN Haustechnik GmbH in den letzten Jahren haustechnische Anlagen geplant, installiert und/oder saniert:</p>
  </div>
  <div class="scroll-rows" aria-hidden="true">
    <div class="scroll-row" data-scroll-x="-0.35">{rows_a}{rows_a}</div>
    <div class="scroll-row scroll-row--outline" data-scroll-x="0.35" style="margin-left:-60%">{rows_b}{rows_b}</div>
  </div>
  <div class="wrap center" data-reveal><a class="btn btn--red" href="/referenzen/">{roll('Zu den Referenzen')} {icon('arrow', 'icon--arrow')}</a></div>
</section>

{partners()}

<section class="section section--red jobs-teaser">
  <div class="wrap split-2">
    <div data-reveal-group>
      <p class="eyebrow eyebrow--light" data-reveal>Karriere bei JORDAN</p>
      <h2 class="split">Wir suchen <em>Verstärkung!</em></h2>
      <ul class="benefit-mini" data-reveal>{''.join(f'<li>{icon("check")} {e(t)}</li>' for _, t in BENEFITS)}</ul>
    </div>
    <div class="job-pills" data-reveal-group>
      {jobs}
      <a class="btn btn--light" href="/jobs/" data-reveal>{roll('Alle Jobangebote')} {icon('arrow', 'icon--arrow')}</a>
    </div>
  </div>
</section>
'''
    page('/', '', 'JORDAN Haustechnik GmbH in Bargeshagen bei Rostock: Planung, Realisierung und Wartung von Heizung, Sanitär, Lüftung, Wärmepumpen, Solar- und Klimaanlagen – seit 1994.', body, 'home', loader=True)


# ---------------------------------------------------------------------------
# Über uns
# ---------------------------------------------------------------------------
def build_about():
    body = f'''
{page_head('Über uns', [('/', 'Startseite'), ('', 'Über uns')], eyebrow='JORDAN Haustechnik GmbH · seit 1994')}
<section class="section section--white pt-0">
  <div class="wrap about">
    <div class="about__img" data-reveal="clip" data-parallax-host>{pic('job-heizungsraum', 'Heizungsraum mit Rohrleitungen – geplant und installiert von JORDAN Haustechnik', extra=' data-parallax="0.08"')}<span class="about__badge"><strong>1994</strong> gegründet</span></div>
    <div class="about__text" data-reveal-group>
      <p class="lead" data-reveal>Die JORDAN Haustechnik GmbH ist seit 1994 ein kompetenter und verlässlicher Partner in der Planung, Realisierung und Wartung von haustechnischen Anlagen. Unser Portfolio umfasst Heizungs-, Sanitär-, Be-/Entlüftungs- und Klimaanlagen nach den aktuellen Energiestandards.</p>
      <p data-reveal>Wir bieten unsere Leistungen sowohl für Privatbesitzer von Ein- und Mehrfamilienhäusern als auch für Gewerbetreibende, öffentliche Träger, Städte und Kommunen an. Im Fokus stehen für uns immer die individuellen Bedürfnisse des Kunden. Gemeinsam entwickeln wir Lösungen, die auf Ihr Budget und Innovationsinteresse zugeschnitten sind, und setzen diese fachmännisch um.</p>
      <p data-reveal>Wir freuen uns, Sie von unseren Leistungen und unserer Qualität zu überzeugen. Vereinbaren Sie bei Interesse einfach einen Termin mit uns.</p>
      <div class="signature" data-reveal><span class="signature__name">Eduard Jordan</span><span>JORDAN Haustechnik GmbH</span></div>
    </div>
  </div>
</section>
<section class="section section--paper">
  <div class="wrap">
    <div class="section-intro" data-reveal-group><p class="eyebrow" data-reveal>Für wen wir arbeiten</p><h2 class="split">Vom Einfamilienhaus bis zur <em>Kommune</em></h2></div>
    <div class="who-grid" data-reveal-group>
      <div class="who" data-reveal data-tilt>{icon('home')}<h3>Privatbesitzer</h3><p>von Ein- und Mehrfamilienhäusern</p></div>
      <div class="who" data-reveal data-tilt>{icon('building')}<h3>Gewerbetreibende</h3><p>Geschäftshäuser, Einkaufsmärkte, Ferienparks</p></div>
      <div class="who" data-reveal data-tilt>{icon('map')}<h3>Öffentliche Träger</h3><p>Städte und Kommunen</p></div>
    </div>
    <div class="stats" data-reveal-group>
      <div class="stat" data-reveal><div class="stat__num"><span data-count="1994" data-plain>1994</span></div><div class="stat__label">gegründet in Bargeshagen</div></div>
      <div class="stat" data-reveal><div class="stat__num"><span data-count="6">6</span></div><div class="stat__label">Leistungsbereiche aus einer Hand</div></div>
      <div class="stat" data-reveal><div class="stat__num"><span data-count="169">169</span></div><div class="stat__label">Studentenwohnungen in Roskilde, Dänemark</div></div>
    </div>
  </div>
</section>
{partners()}
{cta_contact('Vereinbaren Sie einfach einen <em>Termin</em> mit uns.')}
'''
    page('/ueber-uns/', 'Über uns', 'Die JORDAN Haustechnik GmbH ist seit 1994 kompetenter und verlässlicher Partner in der Planung, Realisierung und Wartung haustechnischer Anlagen.', body, 'ueber-uns')


# ---------------------------------------------------------------------------
# Leistungen + 6 Detailseiten
# ---------------------------------------------------------------------------
def build_services():
    body = f'''
{page_hero('Leistungen', [('/', 'Startseite'), ('', 'Leistungen')], 'leistungen-werkzeug', 'Sanitärteile, Rohrzange und Wasserzähler auf einem Bauplan', eyebrow='Beratung · Planung · Realisierung · Wartung')}
<section class="section section--white">
  <div class="wrap split-2 split-2--text" data-reveal-group>
    <p class="lead" data-reveal>Unser Leistungsspektrum reicht von der Beratung und Planung über die Realisierung bis hin zur Wartung haustechnischer Anlagen. Alle Arbeiten können als Neuinstallation oder als Sanierung bestehender Anlagen durchgeführt werden.</p>
    <div>
      <p data-reveal>Wir verfügen über verlässliche Partner für alle Gewerke (Elektriker, Estrich- und Fliesenleger, Maler, Sanitär- und Heizungsbauer etc.). Dadurch können wir Ihnen alle gewünschten Leistungen und Services aus einer Hand anbieten.</p>
      <p data-reveal>Unser Fokus sind maßgeschneiderte Lösungen für unsere Kunden. Jedes Projekt wird von uns sorgfältig und fachmännisch umgesetzt, sei es die Realisierung haustechnischer Anlagen in einem Einfamilienhaus oder in einem gewerblichen oder kommunalen Gebäudekomplex.</p>
    </div>
  </div>
  <div class="wrap" style="margin-top:clamp(2.5rem,5vw,4rem)">{service_grid()}</div>
</section>
<section class="section section--paper">
  <div class="wrap">
    <div class="section-intro" data-reveal-group><p class="eyebrow" data-reveal>Partner für alle Gewerke</p><h2 class="split">Alles aus <em>einer Hand</em></h2></div>
    <ul class="trade-list" data-reveal-group>{''.join(f'<li data-reveal>{icon("check")} {t}</li>' for t in ['Elektriker', 'Estrich- und Fliesenleger', 'Maler', 'Sanitär- und Heizungsbauer', 'etc.'])}</ul>
  </div>
</section>
{cta_contact()}
'''
    page('/leistungen/', 'Leistungen', 'Heizung, Wärmepumpen, Solaranlagen, Sanitär, Be- und Entlüftung und Klimaanlagen – Beratung, Planung, Realisierung und Wartung aus einer Hand.', body, 'leistungen')

    for idx, s in enumerate(SERVICES):
        prev_s = SERVICES[idx - 1]
        next_s = SERVICES[(idx + 1) % len(SERVICES)]
        tabs = ''.join(f'<li><a href="/leistungen/{x["slug"]}/"{" aria-current=page" if x is s else ""}>{icon(x["icon"])}{e(x["name"])}</a></li>' for x in SERVICES)
        w, h = IMG[s['img']]
        portrait = h > w
        body = f'''
{page_head(e(s['name']), [('/', 'Startseite'), ('/leistungen/', 'Leistungen'), ('', s['name'])], eyebrow='Leistungen')}
<div class="wrap"><nav class="svc-tabs" aria-label="Alle Leistungen"><ul>{tabs}</ul></nav></div>
<section class="section section--white pt-s">
  <div class="wrap svc-detail{' svc-detail--portrait' if portrait else ''}">
    <div class="svc-detail__text prose" data-reveal-group>
      {fill(s['body'])}
    </div>
    <figure class="svc-detail__fig" data-reveal="clip">
      <div class="svc-detail__img" data-parallax-host>{pic(s['img'], s['alt'], lazy=False)}</div>
      <figcaption>{e(s['cap'])}</figcaption>
    </figure>
  </div>
</section>
{cta_contact()}
<nav class="svc-pager wrap" aria-label="Weitere Leistungen">
  <a href="/leistungen/{prev_s['slug']}/" class="svc-pager__link">{icon('left')}<span><small>Vorherige Leistung</small>{e(prev_s['name'])}</span></a>
  <a href="/leistungen/{next_s['slug']}/" class="svc-pager__link svc-pager__link--next"><span><small>Nächste Leistung</small>{e(next_s['name'])}</span>{icon('right')}</a>
</nav>
'''
        page(f'/leistungen/{s["slug"]}/', s['name'], s['short'], body, 'leistungen')


# ---------------------------------------------------------------------------
# Referenzen
# ---------------------------------------------------------------------------
def build_references():
    items = ''
    for i, text in enumerate(REFERENCES_ORIGINAL):
        num, _, tag = REFERENCES[i]
        t = e(text)
        if num:  # Zahl im Originaltext groß hervorheben und hochzählen
            t = t.replace(num, f'<mark data-count="{num}">{num}</mark>', 1)
        items += f'''<li class="ref" data-reveal>
  <span class="ref__idx">{i + 1:02d}</span><span class="ref__ico">{icon("building")}</span><span class="ref__text">{t}</span><span class="chip chip--light">{icon('pin')} {e(tag)}</span>
</li>'''
    items += f'<li class="ref ref--more" data-reveal><span class="ref__idx">…</span><span class="ref__ico">{icon("check")}</span><span class="ref__text">und vieles mehr …</span></li>'
    rows_a = ''.join(f'<span>{e(p)} <em>·</em></span>' for p in PLACES)
    body = f'''
{page_head('Referenzen', [('/', 'Startseite'), ('', 'Referenzen')], lead='In diesen Objekten hat die JORDAN Haustechnik GmbH in den letzten Jahren haustechnische Anlagen geplant, installiert und/oder saniert:', eyebrow='Unsere Projekte')}
<section class="section section--white pt-0">
  <div class="wrap"><ol class="refs" data-reveal-group>{items}</ol></div>
</section>
<section class="scroll-rows section--paper" aria-hidden="true">
  <div class="scroll-row" data-scroll-x="-0.4">{rows_a}{rows_a}</div>
</section>
{partners()}
{cta_contact('Ihr Projekt ist das <em>nächste?</em>', 'Ob Einfamilienhaus, Wohnpark oder Gewerbeobjekt – sprechen Sie uns an.')}
'''
    page('/referenzen/', 'Referenzen', 'Referenzen der JORDAN Haustechnik GmbH: Wohnungen, Reethäuser, Ferien- und Wohnparks, Studentenwohnungen und Einkaufsmärkte von Rostock bis Malmö.', body, 'referenzen')


# ---------------------------------------------------------------------------
# Jobs + 3 Stellenanzeigen
# ---------------------------------------------------------------------------
def application_form(job_title=''):
    exp = ''.join(f'<label class="choice"><input type="radio" name="erfahrung" value="{e(v)}"><span>{e(v)}</span></label>' for v in ['Quereinsteiger', '< 5 Jahre', '5 - 10 Jahre', '> 10 Jahre'])
    lic = ''.join(f'<label class="choice"><input type="radio" name="fuehrerschein" value="{v}"><span>{v}</span></label>' for v in ['Ja', 'Nein'])
    opts = ''.join(f'<option{" selected" if j["title"] == job_title else ""}>{e(j["title"])}</option>' for j in JOBS)
    return f'''<form class="form apply-form" name="bewerbung" method="POST" action="/danke/" data-netlify="true" netlify-honeypot="firma-website" data-ajax-form>
  <input type="hidden" name="form-name" value="bewerbung">
  <p class="visually-hidden"><label>Bitte leer lassen: <input name="firma-website" tabindex="-1" autocomplete="off"></label></p>
  <div class="form__row">
    <label>Name *<input name="name" required autocomplete="name"></label>
    <label>Telefonnummer *<input name="telefon" type="tel" required autocomplete="tel"></label>
  </div>
  <label>E-Mail *<input name="email" type="email" required autocomplete="email"></label>
  <label>Berufsbezeichnung<select name="berufsbezeichnung"><option value="">Bitte wählen …</option>{opts}<option>Initiativbewerbung</option></select></label>
  <fieldset><legend>Wie viel Erfahrung hast du bereits sammeln können?</legend><div class="choices">{exp}</div></fieldset>
  <fieldset><legend>Besitzt du einen Führerschein?</legend><div class="choices">{lic}</div></fieldset>
  <label>Wann bist du am besten erreichbar?<input name="erreichbar" placeholder="z. B. werktags ab 17 Uhr"></label>
  <label>Nachricht<textarea name="nachricht" rows="4"></textarea></label>
  <label class="consent"><input type="checkbox" name="einverstanden" value="ja" required><span>Ich bin damit einverstanden, dass meine übermittelten Daten erhoben und gespeichert werden. * <a href="/datenschutz/">Datenschutzerklärung</a></span></label>
  <button class="btn btn--red btn--block" type="submit">{icon('send')} Bewerbung senden</button>
  <p class="form__hint">{icon('lock')} Dauert nur 1 Minute – kein Anschreiben, kein Lebenslauf nötig.</p>
  <div class="form__status" role="status" aria-live="polite"></div>
</form>'''


def contact_box():
    return f'''<div class="contact-box">
  <h3>Jordan Haustechnik</h3>
  <dl>
    <div>{icon('pin')}<dt>Adresse</dt><dd>{STREET}<br>{CITY}</dd></div>
    <div>{icon('phone')}<dt>Telefon</dt><dd><a href="tel:{PHONE_TEL}">{PHONE}</a></dd></div>
    <div>{icon('fax')}<dt>Fax</dt><dd>{FAX}</dd></div>
    <div>{icon('mail')}<dt>E-Mail</dt><dd><a href="mailto:{EMAIL}">{EMAIL}</a></dd></div>
  </dl>
</div>'''


def apply_section(job_title=''):
    return f'''<section class="section section--paper" id="bewerben">
  <div class="wrap apply">
    <div class="apply__side" data-reveal-group>
      <p class="eyebrow" data-reveal>In 1 Minute beworben</p>
      <h2 class="split">Jetzt <em>bewerben</em></h2>
      <div class="note-card" data-reveal>
        <h3>{icon('lock')} Übrigens …</h3>
        <p>Für den Fall, dass du dich zum aktuellen Zeitpunkt noch in einem ungekündigten Arbeitsverhältnis befindest: Wir behandeln deine Bewerbung zu 100&nbsp;% vertraulich!</p>
        <p>{icon('moon')} Gerne finden wir auch gemeinsam einen Termin nach Feierabend, um uns kennenzulernen.</p>
      </div>
      <div data-reveal>{contact_box()}</div>
    </div>
    <div class="apply__form" data-reveal>{application_form(job_title)}</div>
  </div>
</section>'''


def benefits_section():
    cards = ''.join(f'<li class="benefit" data-reveal data-tilt>{icon(ic)}<span>{e(t)}</span></li>' for ic, t in BENEFITS)
    return f'''<section class="section section--dark">
  <div class="wrap">
    <div class="section-intro" data-reveal-group><p class="eyebrow eyebrow--light" data-reveal>Deine Vorteile</p><h2 class="split">Warum du bei uns arbeiten <em>solltest!</em></h2></div>
    <ul class="benefits" data-reveal-group>{cards}</ul>
  </div>
</section>'''


def about_done_section():
    done = ''.join(f'<li data-reveal>{icon("check")} {e(t)}</li>' for t in DONE_LIST)
    strip = ''.join(f'<figure>{pic(n, a)}</figure>' for n, a in JOB_PICS)
    return f'''<section class="section section--white">
  <div class="wrap split-2">
    <div data-reveal-group>
      <p class="eyebrow" data-reveal>Wer wir sind</p>
      <h2 class="split">Über uns</h2>
      {''.join(f'<p data-reveal>{e(p)}</p>' for p in ABOUT_JOB)}
      <a class="btn btn--red" href="#bewerben" data-reveal>{roll('Jetzt bewerben!')} {icon('arrow', 'icon--arrow')}</a>
    </div>
    <div data-reveal-group>
      <h3 class="h3" data-reveal>Was wir bisher alles gemacht haben</h3>
      <ul class="check-list" data-reveal-group>{done}</ul>
    </div>
  </div>
  <div class="photo-strip" aria-label="Einblicke in unsere Arbeit"><div class="photo-strip__track" data-scroll-x="-0.25">{strip}{strip}</div></div>
</section>'''


def job_posting_ld(j):
    data = {
        '@context': 'https://schema.org', '@type': 'JobPosting', 'title': j['title'],
        'description': f'{JOB_INTRO} {j["title"]}. Profil: ' + '; '.join(j['profil']) + '. Aufgaben: ' + '; '.join(j['aufgaben']) + '.',
        'datePosted': '2025-01-01', 'employmentType': 'FULL_TIME',
        'hiringOrganization': {'@type': 'Organization', 'name': FIRMA, 'sameAs': 'https://www.haustechnik-bargeshagen.de/'},
        'jobLocation': {'@type': 'Place', 'address': {'@type': 'PostalAddress', 'streetAddress': STREET, 'postalCode': '18211',
                                                      'addressLocality': 'Bargeshagen', 'addressCountry': 'DE'}},
    }
    return f'\n  <script type="application/ld+json">{json.dumps(data, ensure_ascii=False)}</script>'


def build_jobs():
    cards = ''.join(f'''<a class="job-card" href="/{j['slug']}/" data-reveal data-tilt>
  <div class="job-card__img">{pic(j['img'], j['alt'])}</div>
  <div class="job-card__body"><small>Wir suchen</small><h3>{e(j['list'])}</h3><span class="job-card__more">Zur Stellenanzeige {icon('arrow', 'icon--arrow')}</span></div>
</a>''' for j in JOBS)
    body = f'''
{page_head('Jobangebote', [('/', 'Startseite'), ('', 'Jobs')], lead='Wir suchen: Installateur Heizung/Sanitär, Service Monteure und eine Bürokraft (m/w/d) – in Bargeshagen bei Rostock.', eyebrow='Karriere bei JORDAN Haustechnik')}
<section class="section section--white pt-0">
  <div class="wrap">
    <h2 class="h3" data-reveal>Wir suchen:</h2>
    <div class="job-grid" data-reveal-group>{cards}</div>
  </div>
</section>
{benefits_section()}
{about_done_section()}
{apply_section()}
'''
    page('/jobs/', 'Jobs', 'Jobs bei JORDAN Haustechnik in Bargeshagen: Installateur Heizung/Sanitär, Service Monteure und Bürokraft (m/w/d). Übertariflich, regionale Baustellen, Leistungsprämie.', body, 'jobs')

    for j in JOBS:
        prof = ''.join(f'<li data-reveal>{icon("check")} {e(t)}</li>' for t in j['profil'])
        auf = ''.join(f'<li data-reveal>{icon("wrench")} {e(t)}</li>' for t in j['aufgaben'])
        others = ''.join(f'<a class="job-pill job-pill--dark" href="/{o["slug"]}/">{icon("user")}<span>{e(o["list"])}</span>{icon("arrow", "icon--arrow")}</a>' for o in JOBS if o is not j)
        body = f'''
<section class="job-hero" data-parallax-host>
  <div class="job-hero__media" data-parallax="0.15">{pic(j['img'], j['alt'], lazy=False)}</div>
  <div class="wrap job-hero__inner">
    {breadcrumb([('/', 'Startseite'), ('/jobs/', 'Jobs'), ('', j['list'])])}
    <p class="job-hero__intro" data-reveal>{e(JOB_INTRO)}{' eine' if j['slug'] == 'buero' else ''}</p>
    <h1 class="split">{e(j['title'])}</h1>
    {f'<p class="job-hero__sub" data-reveal>{e(j["sub"])}</p>' if j['sub'] else ''}
    <div class="btn-row" data-reveal>
      <a class="btn btn--red" href="#bewerben">{roll('Jetzt bewerben!')} {icon('arrow', 'icon--arrow')}</a>
      <a class="btn btn--glass" href="tel:{PHONE_TEL}">{icon('phone')} {PHONE}</a>
    </div>
    <ul class="job-facts" data-reveal>
      <li>{icon('pin')} Bargeshagen bei Rostock</li><li>{icon('home')} Jeden Abend zu Hause</li><li>{icon('euro')} Übertariflich</li>
    </ul>
  </div>
</section>
<section class="section section--white">
  <div class="wrap job-lists">
    <div class="job-list" data-reveal-group><h2 class="h3" data-reveal>{icon('user')} Dein Profil:</h2><ul>{prof}</ul></div>
    <div class="job-list" data-reveal-group><h2 class="h3" data-reveal>{icon('list')} Deine Aufgaben:</h2><ul>{auf}</ul></div>
  </div>
</section>
{benefits_section()}
{about_done_section()}
{apply_section(j['title'])}
<section class="section section--white">
  <div class="wrap"><h2 class="h3">Weitere Stellen</h2><div class="job-pills job-pills--row">{others}</div></div>
</section>
'''
        page(f'/{j["slug"]}/', j['title'], f'{JOB_INTRO} {j["title"]} – JORDAN Haustechnik in Bargeshagen. Jetzt in 1 Minute bewerben.', body, 'jobs', extra_head=job_posting_ld(j))


# ---------------------------------------------------------------------------
# Kontakt, Kundendienst, Danke
# ---------------------------------------------------------------------------
def build_contact():
    body = f'''
{page_hero('Kontakt', [('/', 'Startseite'), ('', 'Kontakt')], 'kontakt-plan', 'Bauplan mit Bleistift', lead='Senden Sie uns einfach eine Anfrage für ein Projekt oder eine Frage zu unseren Leistungen, wir nehmen dann schnellstmöglich mit Ihnen Kontakt auf.')}
<section class="section section--white">
  <div class="wrap contact-grid">
    <div data-reveal-group>
      <h2 class="h3" data-reveal>Jordan Haustechnik</h2>
      <div class="contact-cards">
        <a class="contact-card" href="tel:{PHONE_TEL}" data-reveal><span class="contact-card__icon">{icon('phone')}</span><span><small>Telefon</small><strong>{PHONE}</strong></span></a>
        <a class="contact-card" href="mailto:{EMAIL}" data-reveal><span class="contact-card__icon">{icon('mail')}</span><span><small>E-Mail</small><strong>{EMAIL}</strong></span></a>
        <a class="contact-card" href="{MAPS}" target="_blank" rel="noopener" data-reveal><span class="contact-card__icon">{icon('pin')}</span><span><small>Adresse · Route planen</small><strong>{STREET}, {CITY}</strong></span></a>
        <div class="contact-card contact-card--static" data-reveal><span class="contact-card__icon">{icon('fax')}</span><span><small>Fax</small><strong>{FAX}</strong></span></div>
      </div>
      <div data-reveal>{hours_block()}</div>
    </div>
    <div data-reveal>
      <form class="form contact-form" name="kontakt" method="POST" action="/danke/" data-netlify="true" netlify-honeypot="firma-website" data-ajax-form>
        <input type="hidden" name="form-name" value="kontakt">
        <p class="visually-hidden"><label>Bitte leer lassen: <input name="firma-website" tabindex="-1" autocomplete="off"></label></p>
        <h2 class="h3">Anfrage senden</h2>
        <div class="form__row">
          <label>Name *<input name="name" required autocomplete="name"></label>
          <label>Telefon<input name="telefon" type="tel" autocomplete="tel"></label>
        </div>
        <label>E-Mail *<input name="email" type="email" required autocomplete="email"></label>
        <label>Betreff *<select name="betreff" required>
          <option value="">Bitte wählen …</option>
          {''.join(f'<option>{e(s["name"])}</option>' for s in SERVICES)}
          <option>Kundendienst / Wartung / Reparatur</option><option>Sonstiges</option>
        </select></label>
        <label>Ihre Nachricht<textarea name="nachricht" rows="5"></textarea></label>
        <p class="form__hint">Lesen Sie bitte vor dem Versand Ihrer Benachrichtigung die datenschutzrechtlichen Belehrungen und Hinweise und klicken Sie zur Bestätigung Ihrer Kenntnisnahme auf das nebenstehende Kästchen. Erst nach Lesen und Bestätigung der datenschutzrechtlichen Belehrung ist der Versand der E-Mail möglich.</p>
        <label class="consent"><input type="checkbox" name="einverstanden" value="ja" required><span>Ich bin damit einverstanden, dass meine übermittelten Daten erhoben und gespeichert werden. * <a href="/datenschutz/">Datenschutzerklärung</a></span></label>
        <button class="btn btn--red btn--block" type="submit">{icon('send')} Senden</button>
        <div class="form__status" role="status" aria-live="polite"></div>
      </form>
    </div>
  </div>
</section>
'''
    page('/kontakt/', 'Kontakt', f'Kontakt zu JORDAN Haustechnik: {STREET}, {CITY}, Telefon {PHONE}, E-Mail {EMAIL}.', body, 'kontakt')


def build_service_desk():
    body = f'''
{page_hero('Kundendienst', [('/', 'Startseite'), ('/kontakt/', 'Kontakt'), ('', 'Kundendienst')], 'kundendienst-berge', 'Berggipfel über den Wolken', eyebrow='Inspektion · Wartung · Instandhaltung · Reparatur')}
<section class="section section--white">
  <div class="wrap split-2">
    <div data-reveal-group>
      <p class="lead" data-reveal>Die JORDAN Haustechnik GmbH steht Ihnen für Inspektionen, Wartung, Instandhaltung und Reparaturen haustechnischer Anlagen in den Bereichen Heizung, Bad und Sanitär, Lüftung und Elektro unter folgender Rufnummer zur Verfügung.</p>
      <a class="big-phone" href="tel:{PHONE_TEL}" data-reveal>{icon('phone')}<span><small>Kundendienst</small>{PHONE}</span></a>
      <ul class="area-chips" data-reveal>{''.join(f'<li>{icon(ic)} {t}</li>' for ic, t in [('flame', 'Heizung'), ('drop', 'Bad und Sanitär'), ('wind', 'Lüftung'), ('wrench', 'Elektro')])}</ul>
    </div>
    <div data-reveal="scale">{hours_block()}</div>
  </div>
</section>
{cta_contact('Wartung oder Reparatur <em>vereinbaren?</em>')}
'''
    page('/kundendienst/', 'Kundendienst', 'Kundendienst der JORDAN Haustechnik GmbH: Inspektion, Wartung, Instandhaltung und Reparatur von Heizung, Bad und Sanitär, Lüftung und Elektro.', body, 'kontakt')


def build_thanks():
    body = f'''
<section class="section thanks">
  <div class="wrap center" data-reveal-group>
    <span class="thanks__icon" data-reveal="scale">{icon('check')}</span>
    <h1 class="split">Vielen Dank!</h1>
    <p class="lead" data-reveal>Ihre Nachricht ist bei uns angekommen. Wir melden uns schnellstmöglich bei Ihnen.</p>
    <div class="btn-row btn-row--center" data-reveal><a class="btn btn--red" href="/">{roll('Zur Startseite')}</a><a class="btn btn--ghost" href="tel:{PHONE_TEL}">{icon('phone')} {PHONE}</a></div>
  </div>
</section>'''
    page('/danke/', 'Vielen Dank', 'Vielen Dank für Ihre Nachricht.', body)


# ---------------------------------------------------------------------------
# Rechtliches
# ---------------------------------------------------------------------------
def legal(path, title, src, note=''):
    raw = open(os.path.join(HERE, src), encoding='utf-8').read()
    raw = re.sub(r'<!--.*?-->', '', raw, flags=re.S)
    raw = re.sub(r'^<div[^>]*>|</div>\s*$', '', raw.strip())
    raw = re.sub(r'<p>\s*</p>', '', raw)
    raw = re.sub(r'(?<!["=>])(https?://[^\s<]+?)([.,]?)(?=[\s<])', r'<a href="\1" target="_blank" rel="noopener">\1</a>\2', raw)
    body = f'''
{page_head(title, [('/', 'Startseite'), ('', title)])}
<section class="section section--white pt-0">
  <div class="wrap legal prose">{note}{raw}</div>
</section>'''
    page(path, title, f'{title} der {FIRMA}.', body)


def build_404():
    body = f'''
<section class="section thanks">
  <div class="wrap center" data-reveal-group>
    <p class="err-code" data-reveal>404</p>
    <h1 class="split">Diese Seite gibt es nicht.</h1>
    <p class="lead" data-reveal>Vielleicht hilft Ihnen einer dieser Links weiter:</p>
    <div class="btn-row btn-row--center" data-reveal>
      <a class="btn btn--red" href="/">{roll('Startseite')}</a><a class="btn btn--ghost" href="/leistungen/">{roll('Leistungen')}</a><a class="btn btn--ghost" href="/kontakt/">{roll('Kontakt')}</a>
    </div>
  </div>
</section>'''
    page('/404', 'Seite nicht gefunden', 'Seite nicht gefunden.', body)


if __name__ == '__main__':
    print('Erzeuge Seiten nach', SITE)
    build_home()
    build_about()
    build_services()
    build_references()
    build_jobs()
    build_contact()
    build_service_desk()
    build_thanks()
    legal('/impressum/', 'Impressum', 'impressum.html')
    legal('/datenschutz/', 'Datenschutz\u00aderklärung', 'datenschutz.html')
    build_404()
    print('Fertig.')

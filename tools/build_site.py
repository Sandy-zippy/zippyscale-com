#!/usr/bin/env python3
"""Builds the ZippyScale site pages from one place so the header, footer and
head stay identical. Run: python3 tools/build_site.py  (writes the .html files).
Images live in img/work/ (real client work; the client is never named)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EMAIL = "sandy@zippyscale.com"
MAILTO = "mailto:sandy@zippyscale.com?subject=Here%20is%20our%20website"
SITE = "https://www.zippyscale.com/"

MARK = ('<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M4 40V4h8v28h28v8H4z"/>'
        '<path d="M24 4h16v16h-8V12H24V4z"/><path d="M20 20l8-8h4v4l-8 8h-4v-4z"/></svg>')

LINKS = {"websites": "website builds", "landing-pages": "landing pages", "ad-creatives": "ad creatives", "paid-ads": "how we run ads", "social-media": "social media"}

SERVICES = [
    ("websites", "Websites", "Sites that help people decide."),
    ("landing-pages", "Landing pages", "One page that finishes what the ad started."),
    ("ad-creatives", "Ad creatives", "Ads built around one real idea each."),
    ("paid-ads", "Paid ads", "Meta and Google, run and read every week."),
    ("social-media", "Social media", "Posting that backs up your ads."),
]


def head(p, title, desc, path):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="zs-gate" content="landing-page-build">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{SITE}{path}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{SITE}{path}">
<meta name="theme-color" content="#85CED1">
<link rel="icon" href="{p}assets/favicon-64.png" sizes="64x64">
<link rel="apple-touch-icon" href="{p}assets/apple-touch-icon.png">
<link rel="preload" href="{p}fonts/instrument-sans-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{p}fonts/plex-mono-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{p}css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
"""


def header(p, current=""):
    def a(href, label, key):
        cur = ' aria-current="page"' if key == current else ""
        return f'<li><a href="{href}"{cur}>{label}</a></li>'
    return f"""<header class="site-head">
  <div class="wrap">
    <a class="brand" href="{p}index.html" aria-label="ZippyScale home">{MARK}<span>ZippyScale</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <ul class="nav" id="nav">
      {a(p + 'index.html#services', 'Services', 'services')}
      {a(p + 'work/', 'Client work', 'work')}
      {a(p + 'realtors/', 'For realtors', 'realtors')}
      {a(p + 'contact/', 'Contact', 'contact')}
      <li><a class="mail" href="mailto:{EMAIL}">{EMAIL}</a></li>
    </ul>
  </div>
</header>
<main id="main">
"""


def final(p, h2="Send us your website. We will tell you what to fix first."):
    return f"""<section class="sec g-electric final on-electric" aria-labelledby="final-h">
  <div class="wrap">
    <h2 id="final-h" data-fx="jelly">{h2}</h2>
    <div class="row">
      <a class="btn" href="{MAILTO}">Email us your website</a>
      <span class="addr">{EMAIL}</span>
    </div>
  </div>
</section>
"""


def footer(p):
    svc = "".join(f'<li><a href="{p}services/{s}/">{n}</a></li>' for s, n, _ in SERVICES)
    return f"""</main>
<footer class="site-foot">
  <div class="wrap">
    <div class="cols">
      <div>
        <a class="brand" href="{p}index.html" aria-label="ZippyScale home">{MARK}<span>ZippyScale</span></a>
        <p style="margin-top:14px;max-width:34ch">Websites, landing pages, ad creatives, paid ads and social media, built and run by one team.</p>
      </div>
      <div><h4>Services</h4><ul>{svc}</ul></div>
      <div><h4>Company</h4><ul><li><a href="{p}work/">Client work</a></li><li><a href="{p}realtors/">For realtors</a></li><li><a href="{p}contact/">Contact</a></li><li><a href="{p}privacy.html">Privacy</a></li></ul></div>
      <div><h4>Email</h4><ul><li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li>Vancouver, Canada</li></ul></div>
    </div>
    <div class="base"><span>&copy; 2026 ZippyScale</span><span>One team for the whole machine</span></div>
  </div>
</footer>
<script src="{p}js/site.js" defer></script>
<script src="{p}js/fx.js" defer></script>
</body>
</html>
"""


def img(p, name, alt, w, h, cls="", lazy=True):
    c = f' class="{cls}"' if cls else ""
    ld = ' loading="lazy" decoding="async"' if lazy else ""
    return f'<img{c} src="{p}img/work/{name}.webp" alt="{alt}" width="{w}" height="{h}"{ld}>'


# Picture blocks, shared by the home rows and the service pages.
def fxa(fx):
    return f' data-fx="{fx}"' if fx else ""


def pic_browser(p, name, alt, lazy=True, fx=""):
    return f'<div class="pic pic-browser shot"{fxa(fx)}><div class="bar"><i></i><i></i><i></i></div>{img(p, name, alt, 1600, 1000, lazy=lazy)}</div>'


def pic_pair(p, wide, tall, lazy=True, fx="", who="The clinic builder’s"):
    return (f'<div class="pic pic-pair shot"{fxa(fx)}>{img(p, wide, who + " landing page on a laptop", 1600, 1000, lazy=lazy)}'
            f'{img(p, tall, "The same landing page on a phone", 780, 1688, lazy=lazy)}</div>')


def pic_ads(p, names, lazy=True, fx=""):
    return f'<div class="pic pic-ads shot"{fxa(fx)}>' + "".join(
        img(p, f"ad-{n}", f"Clinic builder ad creative: {n.replace('-', ' ')}", 720, 900, lazy=lazy) for n in names) + "</div>"


def pic_run(p, names, lazy=True, fx=""):
    cards = "".join(
        f'<div class="card"><div class="who"><b></b>Clinic builder<br>Sponsored</div>'
        f'{img(p, f"ad-{n}", f"Clinic builder ad running in a feed: {n}", 720, 900, lazy=lazy)}'
        f'<div class="cta"><em>Feed ad</em><span>Learn more</span></div></div>' for n in names)
    return f'<div class="pic pic-run shot"{fxa(fx)}>{cards}</div>'


def pic_grid(p, names, lazy=True, fx=""):
    return f'<div class="pic pic-grid shot"{fxa(fx)}>' + "".join(
        img(p, n, "Finished clinic posted on social", 600, 600, lazy=lazy) for n in names) + "</div>"


def next_four(p, skip):
    links = "".join(f'<a href="{p}services/{s}/"><b>{n}</b><span>{d}</span></a>' for s, n, d in SERVICES if s != skip)
    return f"""<section class="sec g-cloud" aria-labelledby="next-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="next-h">It works best with the other four.</h2><p>A good page cannot save a weak ad, and a good ad leaks into a slow page. These are the pieces around this one.</p></div>
    <nav class="next" aria-label="Other services">{links}</nav>
  </div>
</section>
"""


def write(rel, html):
    out = ROOT / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)
    print("wrote", rel)


# ---------------------------------------------------------------- HOME
def home():
    p = ""
    machine = f"""<div class="machine" aria-label="The five parts we build and run, shown as layers of one machine">
        <div class="stage">
          <div class="layer" style="--i:0">{img(p, 'site-home', 'The clinic builder’s website', 1600, 1000, lazy=False)}</div>
          <div class="layer" style="--i:1">{img(p, 'lp-projects', 'The clinic builder’s ad landing page', 1600, 1000, lazy=False)}</div>
          <div class="layer ads" style="--i:2">{img(p, 'ad-glass', 'Ad creative', 720, 900, lazy=False)}{img(p, 'ad-corridor', 'Ad creative', 720, 900, lazy=False)}{img(p, 'ad-receipt', 'Ad creative', 720, 900, lazy=False)}</div>
          <div class="layer feed" style="--i:3"><div class="card">{img(p, 'ad-vetmove', 'Ad running in a feed', 720, 900, lazy=False)}<span>Sponsored</span></div></div>
          <div class="layer social" style="--i:4">{img(p, 'clinic-axis', 'Clinic post', 900, 600, lazy=False)}{img(p, 'clinic-coastal', 'Clinic post', 900, 600, lazy=False)}{img(p, 'post-1', 'Clinic post', 600, 600, lazy=False)}{img(p, 'post-2', 'Clinic post', 600, 600, lazy=False)}{img(p, 'post-3', 'Clinic post', 600, 600, lazy=False)}{img(p, 'ad-peds', 'Clinic post', 720, 900, lazy=False)}</div>
        </div>
        <div class="tags" aria-hidden="true">
          <span class="tag" style="--i:0">Website</span>
          <span class="tag" style="--i:1">Landing page</span>
          <span class="tag" style="--i:2">Ad creatives</span>
          <span class="tag" style="--i:3">Ads, running</span>
          <span class="tag" style="--i:4">Social</span>
        </div>
        <span class="note hand" aria-hidden="true">all five, one team</span>
      </div>"""

    rows = [
        ("websites", "Build websites", "A website that answers what your buyer is really asking.",
         "Most sites describe the company. Yours should help a visitor decide. We plan the pages around what people ask before they buy, then write, design and build it.",
         ["Pages and structure", "Copy", "Design", "Build and launch"], pic_browser(p, "site-design", "The clinic builder’s design page", fx="droste")),
        ("landing-pages", "Landing pages", "One page for the ad, built to turn a click into a call.",
         "Ad traffic is impatient. The page has to say what the ad promised and make the next step obvious, on a phone first.",
         ["Message match", "Proof up top", "Form or booking", "Phone, tablet, desktop"], pic_pair(p, "lp-top", "lp-phone", fx="cube")),
        ("ad-creatives", "Ad creatives", "Creatives that come from your world, not a template.",
         "People scroll past anything that looks like an ad. We build each creative around one real idea from your business, in every size the platforms want.",
         ["One idea per ad", "Feed, story and reel sizes", "Copy and headlines"], pic_ads(p, ["curtain", "eyechart", "unit"], fx="shatter")),
        ("paid-ads", "Run ads", "We run your Meta and Google ads and read the numbers with you.",
         "Launching is the easy part. The work is watching what the money buys, cutting what does not book calls and backing what does.",
         ["Tracking", "Account setup", "Launch", "Weekly numbers"], pic_run(p, ["cutaway", "dental"], fx="jelly")),
        ("social-media", "Social media", "Posting that keeps you visible between the ads.",
         "People check your profile before they call. We plan the posts, make the reels and carousels, and keep the account active so it backs up the ads.",
         ["Monthly plan", "Reels", "Carousels", "Captions"], pic_grid(p, ["post-4", "post-5", "post-6"], fx="silk")),
    ]
    svc_html = "".join(
        f"""<a class="svc" href="services/{slug}/">
        <div class="what"><span class="mono">{tag}</span><h3>{h}</h3><p>{body}</p>
          <ul>{''.join(f'<li>{c}</li>' for c in chips)}</ul><span class="link go">See {LINKS[slug]}</span></div>
        {pic}
      </a>""" for slug, tag, h, body, chips, pic in rows)

    html = head(p, "ZippyScale | Websites, ads, creatives and social, run by one team",
                "We build your website and landing pages, make your ad creatives, run your Meta and Google ads and keep your social going. One team, one number: calls booked.", "")
    html += header(p)
    html += f"""<section class="hero g-aqua" aria-labelledby="h1">
  <div class="wrap">
    <div>
      <h1 id="h1" data-fx="glass">Your website, ads and social, run by one team.</h1>
      <p class="lede">When the web person blames the ads and the ad person blames the page, nobody owns your leads. We build the site and landing pages, make the creatives, run the ads and keep your social going. One team, answering for one number: <span class="u-lime">calls booked</span>.</p>
      <div class="hero-cta"><a class="btn" href="{MAILTO}">Email us your website</a><span class="mono">We reply with what we would fix first.</span></div>
    </div>
    {machine}
  </div>
</section>

<section class="g-cloud proof" aria-label="Results from client work">
  <div class="wrap" data-fx="jelly">
    <div class="cell"><div class="num">912</div><p>Sales calls booked for a real estate coaching company.</p></div>
    <div class="cell"><div class="num">$250 <small>to</small> $70</div><p>Cost per sales call for that same company.</p></div>
    <div class="cell"><div class="num">$25 <small>a lead</small></div><p>Cost per lead for a commercial realtor.</p></div>
  </div>
</section>

<section class="sec g-cloud" id="services" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="svc-h">Five jobs most businesses hand to five different people.</h2><p>Each one leans on the others. A sharp ad that lands on a slow page just leaks money. So we do all five and look at them together.</p></div>
    {svc_html}
  </div>
</section>

<section class="sec g-electric on-electric" aria-labelledby="steps-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="steps-h">From first look to weekly numbers.</h2></div>
    <ol class="steps" role="list" data-fx="silk">
      <li class="step"><span class="n">1</span><h3>We look</h3><p>At your site, ads and numbers as they are today.</p></li>
      <li class="step"><span class="n">2</span><h3>We build</h3><p>The pieces that are missing or leaking.</p></li>
      <li class="step"><span class="n">3</span><h3>We launch</h3><p>Pages, ads and posts go live together.</p></li>
      <li class="step"><span class="n">4</span><h3>We report</h3><p>You see what each week booked.</p></li>
    </ol>
  </div>
</section>

<section class="sec g-aqua" aria-labelledby="work-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="work-h">All five, live for a clinic builder in BC.</h2><p>They design and build medical clinics. We built their website and ad landing page, make their creatives, run their Meta and Google ads and keep their social going.</p></div>
    <div class="work" data-fx="city">
      <figure class="w-a">{img(p, 'site-construction', 'The clinic builder’s construction page', 1600, 1000)}<figcaption><span>Website, construction page</span><span class="mono">Live site</span></figcaption></figure>
      <figure class="w-b">{img(p, 'site-phone', 'The clinic builder’s website on a phone', 780, 1688)}<figcaption><span>The same site on a phone</span></figcaption></figure>
    </div>
    <div class="work-foot"><a class="link" href="work/clinic-builder/">See everything we do for them</a><a class="link" href="work/">See all our client work</a></div>
  </div>
</section>

<section class="sec g-cloud" aria-labelledby="qa-h">
  <div class="wrap qa-grid">
    <h2 id="qa-h">Before you email us.</h2>
    <div class="qa">
      <details><summary>Who do you work with?</summary><div class="a"><p>Founders, real estate professionals and service businesses that sell something worth a call. Today that includes a clinic builder in BC and realtors across North America.</p></div></details>
      <details><summary>What should I send?</summary><div class="a"><p>Your website link and one line on what you sell. That is enough for us to tell you what we would fix first.</p></div></details>
      <details><summary>Where are you based?</summary><div class="a"><p>Vancouver, Canada. We work with clients across North America.</p></div></details>
      <details><summary>I am a realtor. Is this for me?</summary><div class="a"><p>We run a separate program built only for realtors, with city guides, ads in your name and follow-up for every lead. <a class="link" href="realtors/">See the realtor program</a>.</p></div></details>
    </div>
  </div>
</section>
"""
    html += final(p)
    html += footer(p)
    write("index.html", html)


# ---------------------------------------------------------------- SERVICE PAGES
def service(slug, title, desc, h1, lede, hero_pic, get_h, get_p, items, ex_h, ex_p, ex_html, cta_label):
    p = "../../"
    html = head(p, f"{title} | ZippyScale", desc, f"services/{slug}/")
    html += header(p, "services")
    lis = "".join(f"<li><b>{b}</b><span>{t}</span></li>" for b, t in items)
    html += f"""<section class="page-hero g-aqua" aria-labelledby="h1">
  <div class="wrap">
    <div>
      <nav class="crumb" aria-label="Breadcrumb"><a href="{p}index.html">Home</a><span>{title}</span></nav>
      <h1 id="h1">{h1}</h1>
      <p class="lede">{lede}</p>
      <a class="btn" href="{MAILTO}">{cta_label}</a>
    </div>
    {hero_pic}
  </div>
</section>

<section class="sec g-cloud" aria-labelledby="get-h">
  <div class="wrap split">
    <div><h2 id="get-h">{get_h}</h2><p style="margin-top:20px;font-size:var(--t-m)">{get_p}</p></div>
    <ul class="get">{lis}</ul>
  </div>
</section>

<section class="sec g-aqua" aria-labelledby="ex-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="ex-h">{ex_h}</h2><p>{ex_p}</p></div>
    {ex_html}
  </div>
</section>
"""
    html += next_four(p, slug)
    html += final(p)
    html += footer(p)
    write(f"services/{slug}/index.html", html)


def fig(p, name, alt, w, h, cap=None, cls=""):
    c = f' class="{cls}"' if cls else ""
    fc = f"<figcaption>{cap}</figcaption>" if cap else ""
    return f"<figure{c}>{img(p, name, alt, w, h)}{fc}</figure>"


def services():
    p = "../../"
    service("websites", "Websites",
            "Websites planned, written, designed and built around the question your buyer is asking. Real layouts for phone, tablet and desktop.",
            "Websites that help people decide.",
            "A visitor gives your site a few seconds to answer one question: are these the right people for me? We plan, write, design and build the site around that question.",
            pic_browser(p, "site-home", "The clinic builder’s home page", lazy=False, fx="droste"),
            "What we build", "Everything from the first page plan to launch day.",
            [("Structure", "Which pages you need and what each one has to answer, planned before any design."),
             ("Copy", "Written from your buyer's side of the table, in plain words."),
             ("Design", "A look that fits your brand, with its own layout for phone, tablet and desktop."),
             ("Build", "Fast, hand-built pages you own, with the basics search engines need."),
             ("Launch", "We put it live and fix what the first real visitors show us.")],
            "Built for a clinic builder",
            "A clinic builder’s site that lets a doctor walk through their future clinic before anything is built.",
            '<div class="example" data-fx="city">' + fig(p, "site-design", "The clinic builder’s design page with a 3D clinic plan", 1600, 1000, "Design page with the clinic walk-through")
            + fig(p, "site-medical", "The clinic builder’s medical clinics page", 1600, 1000, "Medical clinics page") + "</div>",
            "Email us your website")

    service("landing-pages", "Landing pages",
            "Landing pages that carry the ad's promise, prove it fast and turn a click into a call or booking.",
            "Landing pages that finish what the ad started.",
            "Someone tapped your ad because one line caught them. The page has to pick up that exact thought, prove it fast and make the next step easy on a phone.",
            pic_browser(p, "lp-top", "The clinic builder’s landing page", lazy=False, fx="cube"),
            "What goes into one", "Built for paid traffic, so every part has a job.",
            [("Message match", "The headline carries the promise from the ad, word for word where it matters."),
             ("Proof up top", "Video, real work or numbers right where people decide to stay or leave."),
             ("One next step", "A form or booking that asks only what you need to call them back."),
             ("Every screen", "Its own layout for phone, tablet and desktop, not a squeezed column."),
             ("Tracking", "Every form and booking reported back to the ad account, so the ads learn who converts.")],
            "Built for a clinic builder",
            "One page that every one of their ads points to, for clinic owners who are building, moving or renovating.",
            '<div class="example" data-fx="city">' + fig(p, "lp-projects", "Projects section of the clinic builder’s landing page", 1600, 1000, "Real finished clinics, further down the page")
            + fig(p, "lp-phone", "The clinic builder’s landing page on a phone", 780, 1688, "The top of the page on a phone", "tall") + "</div>",
            "Email us your ad link")

    service("ad-creatives", "Ad creatives",
            "Ad creatives built around one real idea from your business, in feed, story and reel sizes, with copy to match.",
            "Ad creatives built around your world.",
            "A stock photo and a headline gets scrolled past. We pick one real thing from your business, build the ad around it and make it in every size the feed, stories and reels need.",
            pic_ads(p, ["curtain", "unit", "cutaway"], lazy=False, fx="shatter"),
            "What a round includes", "Each creative is its own idea, made to stop one kind of buyer.",
            [("One idea per ad", "Every creative has its own concept, never one template with the words swapped."),
             ("Three sizes", "Square, 4:5 and 9:16, each laid out on its own, not cropped."),
             ("Copy", "Primary text, headlines and descriptions written for each idea."),
             ("Checked", "Text size, contrast, safe zones and every claim checked before launch."),
             ("New rounds", "Fresh creatives when the numbers say the current ones are tiring.")],
            "Made for a clinic builder",
            "Each ad takes an object from a clinic owner's world and turns it into the hook.",
            '<div class="example three" data-fx="city">' + fig(p, "ad-glass", "Clinic builder ad creative built around clinic glass", 720, 900)
            + fig(p, "ad-corridor", "Clinic builder ad creative built around a clinic corridor", 720, 900)
            + fig(p, "ad-receipt", "Clinic builder ad creative built around a receipt", 720, 900) + "</div>",
            "Email us your current ads")

    service("paid-ads", "Paid ads",
            "Meta and Google ads set up, launched and run by the same team that makes the creative and the landing page.",
            "Paid ads, run by the people who made them.",
            "When the creative, the page and the ad account sit with one team, nobody can blame the other piece. We set up, launch and run your Meta and Google ads, and show you what each week bought.",
            pic_run(p, ["dental", "vetmove"], lazy=False, fx="jelly"),
            "What running your ads means", "The spend is yours. Making it book calls is our job.",
            [("Tracking first", "Pixel, conversions and lead events checked before a dollar is spent."),
             ("Simple structure", "Campaigns kept simple so the platforms can learn, with the creative doing the targeting."),
             ("Launch", "Ads, pages and forms go live together and get tested the way a visitor uses them."),
             ("Weekly read", "Cost, clicks, page views and leads, read every week with what we are changing and why."),
             ("Search terms", "On Google, we review what people actually searched and cut the waste.")],
            "Run for a clinic builder",
            "Meta and Google ads for clinic owners, all pointing at one landing page.",
            '<div class="example three" data-fx="city">' + fig(p, "ad-peds", "Clinic builder ad for a pediatric clinic", 720, 900)
            + fig(p, "ad-curtain", "Clinic builder ad built around a privacy curtain", 720, 900)
            + fig(p, "ad-eyechart", "Clinic builder ad built around an eye chart", 720, 900) + "</div>",
            "Email us your ad account goals")

    service("social-media", "Social media",
            "Social media planned and made for you: reels, carousels and captions that back up what your ads say.",
            "Social media that backs up your ads.",
            "Before people call, they check your profile. If it is quiet or off-brand, the ad loses them there. We plan the posts, make the reels and carousels, and keep the account going.",
            pic_grid(p, ["post-1", "post-2", "post-3", "post-4", "post-5", "post-6"], lazy=False, fx="silk"),
            "What we handle", "Your account stays active without you having to think about it.",
            [("Plan", "A monthly plan built from your work, your team and your clients' questions."),
             ("Reels", "Short videos cut to the beat, with real footage from your business."),
             ("Carousels", "Swipe posts with a sharp hook on every slide."),
             ("Captions", "Captions that add something the video did not already say."),
             ("Brand", "Your logo, colours and voice on every post.")],
            "For a clinic builder",
            "Finished clinics, the team and the build, posted so a doctor scrolling the profile sees real work.",
            '<div class="example" data-fx="city">' + fig(p, "clinic-axis", "A finished primary care clinic", 900, 600, "A primary care clinic they built")
            + fig(p, "clinic-coastal", "A finished pharmacy", 900, 600, "A pharmacy they built") + "</div>",
            "Email us your profile")


# ---------------------------------------------------------------- CLIENT WORK INDEX
def pic_flow(steps, big=(), fx=""):
    lis = "".join(f'<li><span class="mono">{i}</span>{t}</li>' for i, t in enumerate(steps, 1))
    nums = "".join(f'<div>{n}<p>{t}</p></div>' for n, t in big)
    bigh = f'<div class="big">{nums}</div>' if big else ""
    return f'<div class="pic pic-flow shot"{fxa(fx)}><ol style="--n:{len(steps)}">{lis}</ol>{bigh}</div>'


def work_index():
    p = "../"
    cases = [
        ("work/clinic-builder/", "Clinic builder, BC", "All five pieces, run every week.",
         "They design and build medical, dental, pharmacy and veterinary clinics. We built their website and ad landing page, make their creatives, run their Meta and Google ads and keep their social going.",
         ["Website", "Landing page", "Ad creatives", "Meta and Google ads", "Social"],
         pic_browser(p, "site-medical", "The clinic builder’s medical clinics page", fx="droste")),
        (None, "Pet robot startup", "A pre-launch funnel they own.",
         "They were taking a home robot for pets to Kickstarter. We rebuilt their page as code they own, with an email step before a paid early reservation, then checkout, a thank-you page and tracking on every step. We ran the Meta ads that fed it.",
         ["Landing page", "Reservation funnel", "Tracking", "Meta ads"],
         pic_pair(p, "pet-lp", "pet-phone", fx="cube", who="The pet robot’s")),
        (None, "Same startup, second launch", "A new page when the product changed.",
         "When they moved the robot to an open-source model, the old story no longer fit. We built a fresh launch page for the new pitch and kept the first one live, so neither launch broke the other.",
         ["Landing page", "Positioning", "Launch"],
         pic_browser(p, "pet-open", "The open-source pet robot’s launch page", fx="glass")),
        (None, "Real estate coaching company, Vancouver", "Calls booked for a coach who sells to realtors.",
         "Realtors scroll past coaching ads all day. We cut video ads from the coach's own footage, built the landing page and sales video, added a webinar and an email follow-up, and ran the Meta ads behind it.",
         ["Video ads", "Landing page", "Sales video", "Webinar", "Emails", "Meta ads"],
         pic_flow(["Video ad from his footage", "Landing page", "Sales video", "Booked sales call"],
                  [("912", "Sales calls booked"), ("$250 to $70", "Cost per sales call")], fx="jelly")),
        (None, "Real estate coaching company, Toronto", "The same system, for a second coach.",
         "A coach for real estate agents needed agents to apply, not just click. We made the sales videos, the landing page, the pitch deck, the first emails and the ad copy, then cut his video ads.",
         ["Sales videos", "Landing page", "Pitch deck", "Emails", "Ad copy", "Video ads"],
         pic_flow(["Ad", "Landing page", "Sales video", "Application", "Sales call"], fx="silk")),
        (None, "Commercial realtor, Vancouver", "Leads for commercial property, for about two years.",
         "Commercial buyers and tenants are few and specific. We ran the ads and made the content that kept this realtor in front of them.",
         ["Ads", "Content"],
         pic_flow(["Content", "Ads", "Lead", "Call"], [("$25", "Cost per lead")], fx="shatter")),
    ]
    rows = ""
    for href, tag, h, body, chips, pic in cases:
        open_, close = (f'<a class="svc case" href="{p}{href}">', "</a>") if href else ('<article class="svc case">', "</article>")
        go = '<span class="link go">See everything we do for them</span>' if href else ""
        rows += f"""{open_}
        <div class="what"><span class="mono">{tag}</span><h3>{h}</h3><p>{body}</p>
          <ul>{''.join(f'<li>{c}</li>' for c in chips)}</ul>{go}</div>
        {pic}
      {close}"""
    more = [("Medical company", "Search, blog articles and video, so people searching for them find answers."),
            ("Design agency", "LinkedIn and email outreach to find their next clients."),
            ("Realtors", "Short videos for agents building a name in their market.")]
    more_html = "".join(f"<li><b>{a}</b><span>{b}</span></li>" for a, b in more)
    html = head(p, "Client work | ZippyScale",
                "Websites, landing pages, funnels and ads ZippyScale has built and run for Canadian clinics, realtors, coaches and a robot startup.", "work/")
    html += header(p, "work")
    html += f"""<section class="page-hero g-aqua" aria-labelledby="h1">
  <div class="wrap">
    <div>
      <nav class="crumb" aria-label="Breadcrumb"><a href="{p}index.html">Home</a><span>Client work</span></nav>
      <h1 id="h1">The work, not the logos.</h1>
      <p class="lede">Clinics, realtors, coaches and a robot startup, mostly in Canada. We name clients by what they do, and show what we built and what it booked.</p>
      <a class="btn" href="{MAILTO}">Email us your website</a>
    </div>
    {pic_pair(p, "lp-top", "lp-phone", lazy=False, fx="glass")}
  </div>
</section>

<section class="sec g-cloud" aria-labelledby="cases-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="cases-h">What we built, and for whom.</h2><p>Some clients needed one piece. Most needed the page, the ads and the follow-up working together.</p></div>
    {rows}
  </div>
</section>

<section class="sec g-aqua" aria-labelledby="more-h">
  <div class="wrap split">
    <div><h2 id="more-h">Smaller jobs, same care.</h2><p style="margin-top:20px;font-size:var(--t-m)">Not every client needs the whole machine on day one.</p></div>
    <ul class="get">{more_html}</ul>
  </div>
</section>
"""
    html += final(p, "Want to be the next one on this page?")
    html += footer(p)
    write("work/index.html", html)


# ---------------------------------------------------------------- CLINIC BUILDER CASE
def clinic_builder():
    p = "../../"
    html = head(p, "Clinic builder | ZippyScale client work",
                "How ZippyScale runs the website, landing page, ad creatives, Meta and Google ads and social media for a BC clinic design-build company.", "work/clinic-builder/")
    html += header(p, "work")
    rows = [
        ("websites", "Website", "A site that shows the clinic before it exists.", "Each service page opens on the thing a doctor is trying to picture, like a 3D plan of their future clinic.", pic_browser(p, "site-design", "Clinic builder design page", fx="droste")),
        ("landing-pages", "Landing page", "One page for every ad.", "All Meta traffic goes to one page with one message, so every ad builds on the same promise.", pic_pair(p, "lp-top", "lp-phone", fx="cube")),
        ("ad-creatives", "Ad creatives", "Hooks from a clinic owner's world.", "Each creative is built around one object from their world, made in three sizes.", pic_ads(p, ["glass", "corridor", "receipt"], fx="shatter")),
        ("paid-ads", "Ads, running", "Meta and Google, read every week.", "We run the accounts and look at cost, clicks, page views and leads together with the pages and creatives.", pic_run(p, ["cutaway", "vetmove"], fx="jelly")),
        ("social-media", "Social", "Real clinics, posted.", "Finished builds, the team and the process, so the profile backs up the ads.", pic_grid(p, ["post-1", "post-2", "post-3"], fx="silk")),
    ]
    rows_html = "".join(
        f"""<a class="svc" href="{p}services/{slug}/">
        <div class="what"><span class="mono">{tag}</span><h3>{h}</h3><p>{body}</p><span class="link go">How we do {tag.lower()}</span></div>
        {pic}
      </a>""" for slug, tag, h, body, pic in rows)
    html += f"""<section class="page-hero g-aqua" aria-labelledby="h1">
  <div class="wrap">
    <div>
      <nav class="crumb" aria-label="Breadcrumb"><a href="{p}index.html">Home</a><a href="{p}work/">Client work</a><span>Clinic builder</span></nav>
      <h1 id="h1">A clinic builder, all five pieces.</h1>
      <p class="lede">They design and build medical, dental, optometry, pharmacy and veterinary clinics in BC. We run the whole machine around it, from the website to the ads.</p>
      <a class="btn" href="{MAILTO}">Email us your website</a>
    </div>
    {pic_browser(p, 'site-home', 'The clinic builder’s home page', lazy=False, fx="glass")}
  </div>
</section>

<section class="sec g-cloud" aria-labelledby="pieces-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="pieces-h">What we do for them, piece by piece.</h2><p>Every piece points at the same thing: a clinic owner who wants to talk about their unit.</p></div>
    {rows_html}
  </div>
</section>
"""
    html += final(p, "Want the same machine for your business?")
    html += footer(p)
    write("work/clinic-builder/index.html", html)


# ---------------------------------------------------------------- CONTACT
def contact():
    p = "../"
    html = head(p, "Contact | ZippyScale", "Email ZippyScale your website and one line on what you sell. We reply with what we would fix first.", "contact/")
    html += header(p, "contact")
    html += f"""<section class="page-hero g-aqua" aria-labelledby="h1">
  <div class="wrap">
    <div>
      <nav class="crumb" aria-label="Breadcrumb"><a href="{p}index.html">Home</a><span>Contact</span></nav>
      <h1 id="h1" data-fx="glass">Tell us what you sell.</h1>
      <p class="lede">Email is the fastest way to reach us. Send your website and one line about your business, and we will reply with what we would fix first.</p>
    </div>
    <div class="contact-card">
      <span class="mono">Email</span>
      <a class="addr" href="mailto:{EMAIL}">{EMAIL}</a>
      <a class="btn" href="{MAILTO}">Email us your website</a>
    </div>
  </div>
</section>

<section class="sec g-cloud" aria-labelledby="send-h">
  <div class="wrap split">
    <div><h2 id="send-h">What helps us reply well.</h2><p style="margin-top:20px;font-size:var(--t-m)">None of this is required. It just means our first reply can be specific.</p></div>
    <ol class="send">
      <li>Your website link</li>
      <li>What you sell and who usually buys it</li>
      <li>What you have tried so far: ads, agencies, freelancers</li>
    </ol>
  </div>
</section>
"""
    html += footer(p)
    write("contact/index.html", html)


if __name__ == "__main__":
    home()
    services()
    work_index()
    clinic_builder()
    contact()

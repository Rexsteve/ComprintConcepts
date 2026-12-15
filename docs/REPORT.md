# Comprint website v2: report

## What changed from v1 and why
- Speed: first load of the home page is about 110 KB (including both fonts). Services first load is about 85 KB. No stock photos on Home or Services: products are drawn as small cached SVG illustrations (one 20 KB file for all 39). Below-the-fold sections render lazily, images lazy-load, one font file removed, no third-party requests.
- Wording: plain and short, in the spirit of the plain-language revision ("What we print", "How to order", "Get a quote").
- Home: one distinct green WhatsApp button (hero, header, floating button, mobile menu), a search box ("What do you need printed?"), quick links, product tiles, 8 category cards, 3-step ordering guide, scrolling client logos, samples, contact facts, and the enquiry form.
- Services works like an online shop: search, category sidebar (desktop) or category chips (mobile), 39 product cards (2 per row on phones), Add to quote with + / - steppers, a quote list that follows you between pages, and one-tap send on WhatsApp or email with the whole list. Each card also has a direct WhatsApp button.
- Nothing is hidden behind sticky bars: the header slides away when you scroll down and returns when you scroll up; the sidebar/chips sit below it; the quote bar and WhatsApp button never cover the page's own buttons.
- Motion: tiles rise and float in, cards fade in on filtering, sections reveal on scroll, logos scroll slowly, WhatsApp button pulses. Transform/opacity only, and all of it switches off for visitors who prefer reduced motion.
- Kept from v1: the enquiry form (now merges your quote list), dark/light toggle, logo badge, honest content rules.

## Content rules kept
No founding date, years, client counts, turnaround or delivery promises, equipment claims, testimonials or invented projects. Photos on the Samples page are labelled as examples. Opening hours and the client list come from the original site: please confirm both.

## Needs your confirmation
- Each client relationship and permission to show each logo. The wording is neutral ("Our clients", "Some of the organisations on our client list"); soften or remove any you cannot confirm. Public sources confirm the organisations exist, not that Comprint printed for them.
- Opening hours (Mon-Fri 8-6, Sat 9-5) were on the old site.
- Item names/descriptions were shortened from the old services page; check them against what Comprint really offers.
- Client logos are low resolution originals; ask each client for a higher-resolution logo if possible.

## Tests run (Chromium, automated): all pass
Links/anchors/assets resolve; alt text and image dimensions; JSON-LD parses; 39 cards; search, category filters, ?q= from home and #category deep links; add/step/remove, badge counts, quote persistence across pages; WhatsApp/email messages contain the right items and number; drawer Esc/focus; home form merges the list; samples filter; dark theme; mobile menu; no horizontal overflow at 320/390/768/1280/1920; header hides on scroll down and returns on scroll up; no console errors.
Not tested: real phones, Safari, Lighthouse scores, `.htaccess` on your host.

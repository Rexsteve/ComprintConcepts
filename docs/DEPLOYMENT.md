# Deploy to cPanel (about 10 minutes)

1. cPanel > File Manager > `public_html`. Download a backup of the current site first.
2. Delete the old files and the old `images/` folder (the new site uses `assets/`). Keep `google09f2d87228059ec6.html`.
3. Upload everything inside this folder (zip it, upload, Extract). Turn on "Show hidden files" so `.htaccess` comes across. `docs/` is optional.
4. Open https://comprintltd.com and check: home, Services (add two items, open the quote list, tap Send on WhatsApp), Samples, Clients, and the green WhatsApp button on your phone.
5. Search Console: resubmit https://comprintltd.com/sitemap.xml
6. Optional: uncomment the redirect block at the bottom of `.htaccess` once https works, to force https and the non-www address.

## Editing later
- Phone/email/address: search the HTML files for `254796333279`, `comprintconcepts@gmail.com` and `Munyu Road`, and the top of `assets/js/main.js`.
- Add a service: copy one `<article class="card">` block in `services.html` (change data-id, data-name, data-icon, text and the WhatsApp link). Icons available: see `assets/img/products.svg`.
- Add a client logo: put the image in `assets/img/logos/` and copy a `<li>` in `clients.html`.
- Real work photos: add optimised images to `assets/img/showcase/` and copy a `<figure class="sm">` in `portfolio.html`.

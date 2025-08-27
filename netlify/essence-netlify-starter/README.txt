# Essence Medspa — Netlify Starter

This bundle gives you:
- `/css/style.css` consolidated from your uploaded service pages + style guide
- `/js/includes.js` to inject `/partials/header.html` and `/partials/footer.html`
- `404.html` branded error page
- `netlify.toml` with caching + 404 routing
- `robots.txt` and a starter `sitemap.xml`

## How to use
1. Copy the `css/`, `js/`, `404.html`, `netlify.toml`, `robots.txt`, and `sitemap.xml` into the root of your GitHub repo.
2. Keep your existing `/partials/header.html` and `/partials/footer.html` (the loader expects those exact paths).
3. In every HTML page, place:
   ```html
   <link rel="stylesheet" href="/css/style.css">
   ...
   <div data-include="header"></div>
   <!-- page content -->
   <div data-include="footer"></div>
   <script src="/js/includes.js" defer></script>
   ```
4. Push to GitHub. Netlify will deploy automatically.
5. Update `sitemap.xml` as you add pages (or generate one in your CI).

> Tip: Keep Open Graph images in `/images/og/` sized at 1200×630.


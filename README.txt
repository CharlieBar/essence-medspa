
Essence Medspa Static Site Setup
================================

This project contains a collection of ready‑made files to help you
deploy your static site on Netlify. Below you will find a brief
overview of each file and where it should live in your repository.

Directory layout
----------------
You should organise your project with a structure similar to this:

```
my‑website/
├── index.html                ← homepage
├── 404.html                 ← custom not‑found page (provided)
├── sitemap.xml              ← SEO sitemap (provided)
├── robots.txt               ← robots rules (provided)
├── netlify.toml             ← Netlify config (provided)
├── css/
│   └── style.css            ← global styles (provided)
├── js/
│   └── includes.js          ← partials loader (provided)
├── partials/
│   ├── header.html          ← your site header
│   └── footer.html          ← your site footer
└── services/
    ├── botox‑chicago.html   ← service pages
    └── massage‑therapy‑chicago.html
```

What the provided files do
--------------------------

* **style.css** – Consolidates all of the design tokens,
  layout utilities and component styles extracted from the sample
  pages. Link to this file from all of your HTML documents
  instead of embedding large `<style>` blocks.

* **includes.js** – A tiny script that loads your header and
  footer from the `partials` directory into any page containing
  `<div data‑include="header"></div>` and `<div data‑include="footer"></div>`.
  This removes duplication and makes site‑wide updates simple.

* **404.html** – A friendly error page shown whenever a user
  requests a path that doesn't exist. It uses the same styles as
  the rest of your site and offers a button back to the homepage.

* **netlify.toml** – Configuration file telling Netlify to
  publish the root directory, handle pretty URLs and serve the
  `404.html` file when a route is not found. It also sets long
  cache headers for your images, CSS and JS for better
  performance.

* **robots.txt** – Allows all search engines to crawl your site
  and points them to your sitemap. Update the domain in the
  `Sitemap:` line when deploying.

* **sitemap.xml** – A basic sitemap listing the root page and
  two example service pages. As you add more pages you should
  append additional `<url>` entries and adjust the domain.

Getting started locally
-----------------------
1. Copy `css/style.css` into a `css` folder within your project.
2. Copy `js/includes.js` into a `js` folder.
3. Copy `404.html`, `netlify.toml`, `robots.txt` and `sitemap.xml`
   into the root of your project.
4. Place your existing header and footer markup into
   `partials/header.html` and `partials/footer.html` respectively.
5. In each HTML page, remove the large inline `<style>` blocks
   and instead add:

   ```html
   <link rel="stylesheet" href="/css/style.css">
   <div data‑include="header"></div>
   <!-- page content -->
   <div data‑include="footer"></div>
   <script src="/js/includes.js" defer></script>
   ```

6. Commit your changes and push to GitHub. When Netlify builds
   your site it will read `netlify.toml` and serve the files
   accordingly.

Updating the sitemap
--------------------
Whenever you add or remove pages, update `sitemap.xml` to reflect
those changes and keep search engines informed. Each URL should be
wrapped in a `<url>` tag and include the full absolute path
(e.g. `https://example.com/new‑service.html`).

Deploying to Netlify
--------------------
Once your repository is connected to Netlify, deployments will
occur automatically on every push. Ensure that the `Publish
directory` in your Netlify settings is set to the root of the
repository (".") and that no build command is specified since
this is a purely static site.

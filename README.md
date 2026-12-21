# Lokesh Satyavada — Portfolio

A single-page portfolio for DevSecOps, DevOps, SRE, platform and MLOps roles. It is a plain static site with no framework, no build step and no dependencies except one Google Font. The look is a minimal "terminal of the future": Matrix code rain with Blade Runner-style amber and teal accents.

## Edit content
Everything on the page comes from **[content.js](content.js)**. Edit it, save, refresh.

| To change… | Edit in `content.js` |
|---|---|
| Name, tagline, contact links | top of the file (`name`, `tagline`, `email`, `linkedin`, `github`) |
| Typed hero roles | `roles` |
| Hero network/firewall demo (scenario buttons, log lines, lessons, routes) | `demo`: `topics` make the buttons; each event's `topic` decides which button plays it (routes are listed in the comment above it) |
| Headline numbers | `stats` |
| Skills panels | `capabilities` |
| Jobs | `experience` |
| Projects | `projects` (optional `link` and `repo` per project) |
| Certifications | `certifications` |

An empty array hides its section.

> **First thing to do:** replace `YOUR-HANDLE` in the `linkedin` URL. To show a GitHub button, set `github`.

### Add a blog post
Add an object at the top of `blogs` in `content.js`. The "Transmissions" section appears once there is at least one post, newest first.

```js
blogs: [
  {
    title: "How I cut our AWS bill by 34%",
    url: "https://medium.com/@you/your-post",
    date: "2026-01-15",
    tags: ["AWS", "FinOps"],
    summary: "One sentence on what the reader will learn.",
  },
],
```

## Preview locally
Double-click `index.html`, or run a local server:

```bash
python -m http.server 8000   # then open http://localhost:8000
```

## Deploy (free, GitHub Pages)
Repo: https://github.com/sLokesh-code/lokesh-satya-folio

1. Push changes: `git add . && git commit -m "message" && git push`
2. Once only: in the repo go to **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**. The site goes live at https://slokesh-code.github.io/lokesh-satya-folio/ until the custom domain is connected.
3. The repo must be **public** for free GitHub Pages.
4. Every later change: edit `content.js`, then `git add . && git commit -m "update" && git push`. The site updates in about a minute.

## Custom domain (the only cost: about $10–12/yr)
Hosting on GitHub Pages is free, HTTPS included. Buy the domain from **Cloudflare Registrar**, which charges cost price: renewals cost the same as the first year, and WHOIS privacy and DNS are free. Don't buy add-ons (SSL, privacy, email); you don't need them.

1. **Buy the domain:** Cloudflare dashboard → Domain Registration → Register Domains.
2. **Verify it with GitHub:** GitHub → your profile Settings → Pages → *Add a verified domain*. Add the TXT record it shows in Cloudflare DNS. This stops anyone else from claiming your domain on GitHub.
3. **Point DNS at GitHub:** in Cloudflare DNS, set every record below to **DNS only** (grey cloud):

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `slokesh-code.github.io` |

4. **Add a `CNAME` file:** create a file named `CNAME` in this folder containing only your domain (e.g. `lokeshsatyavada.com`), then commit and push.
5. **Connect it in the repo:** Settings → Pages → Custom domain → enter the domain → Save. When the DNS check turns green (minutes to a few hours), tick **Enforce HTTPS**.

**Check it:** `nslookup <your-domain>` should return the four GitHub IPs, and `https://<your-domain>` should load with a padlock.

## Files
| File | Purpose |
|---|---|
| `content.js` | All the content (the one you edit) |
| `index.html` | Page shell and SEO tags |
| `styles.css` | Theme (colors are CSS variables at the top) |
| `main.js` | Renders sections, Matrix rain, typing effect |
| `assets/favicon.svg` | Tab icon |
| `.gitignore` | Keeps the résumé PDFs (which contain a phone number) out of the public repo |

## Notes
- Respects `prefers-reduced-motion`: rain, typing and reveal animations switch off.
- The rain pauses when scrolled out of view or when the tab is hidden.
- Retheme by changing `--matrix`, `--amber` and `--teal` in `styles.css`.

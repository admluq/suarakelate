# Suara Kelate

Portal berita & komuniti Kelantan. A static site (plain HTML/CSS/JS) with no build step. It's hosted free on GitHub Pages.

## Structure

| File | What it is |
|---|---|
| `index.html` | Homepage (latest news) |
| `berita.html` | All articles with category filter |
| `tentang.html` | About |
| `hubungi.html` | Contact form (opens the visitor's email app) |
| `artikel/*.html` | One file per article |
| `assets/posts.js` | **The article list** – edit this to add news |
| `assets/style.css` | Design (colours at the top) |
| `assets/main.js` | Header, footer, social links |

## Add a new article

1. Copy `artikel/selamat-datang.html` to `artikel/your-slug.html` and edit the title, text, date and category.
2. Add an entry at the **top** of `assets/posts.js` (the top one becomes the featured story).
3. Optional image: put it in `assets/img/` and set `gambar: "assets/img/name.jpg"`.

## Things to personalise

- `hubungi.html` → change `EMEL = "hello@example.com"` to your real email.
- `assets/main.js` → replace the Facebook / Instagram / TikTok links in the footer.

## Go live with your GoDaddy domain

### 1. Turn on GitHub Pages
GitHub repo → **Settings → Pages** → Source: *Deploy from a branch* → pick the branch with this site (e.g. `main`), folder `/ (root)` → Save.

### 2. Set the custom domain
Same page → **Custom domain** → type your domain (e.g. `suarakelate.com`) → Save. GitHub creates a `CNAME` file automatically.

### 3. DNS at GoDaddy
GoDaddy → **My Products → your domain → DNS → Manage DNS**. Delete any existing `A` record for `@` (and GoDaddy's "Parked" record), then add:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `<your-github-username>.github.io` |

DNS can take from a few minutes up to 24–48 hours to update.

### 4. HTTPS
Back in **Settings → Pages**, tick **Enforce HTTPS** once it becomes available.

## Preview locally

```bash
python3 -m http.server 8000
```
Then open http://localhost:8000

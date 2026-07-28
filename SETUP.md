# Protecht website setup

**Site folder:** `C:\.Grok\Grok_Build_Sessions\Website_Design\protecht-hub`  
**Goal host:** **protecht.shop** (short pad URL + brand hub)  
**Legal:** Web IT Solutions LLC · Brand: Protecht Hoist Pads  
**Contact:** sales@protechthoist.com · (810) 666-1565  

Shopify stays on **protechthoist.com** for now. This hub is the marketing home (where to buy + B2B).

---

## 1. Preview on this PC (do this first)

Double-click `preview.bat`, or:

```powershell
cd "C:\.Grok\Grok_Build_Sessions\Website_Design\protecht-hub"
npm start
```

Open **http://localhost:5173**

Sanity check:

```powershell
npm run check
```

---

## 2. Register domain (owner)

1. ~~Buy **protecht.shop**~~ — **DONE 2026-07-28** (registration in progress at checkout; ~$1.10 first year).
2. Wait until the registrar shows the domain **Active** (not only “registration in progress”).
3. Turn on free: **auto-renew**, **domain lock**, **account 2FA** (skip paid Full Domain Protection unless you want it).
4. Tell the agent which registrar (GoDaddy / Namecheap / Cloudflare / etc.) and we deploy + wire DNS.

---

## 3. Deploy (pick one — free static hosting)

### Option A — Cloudflare Pages (recommended)

1. Create free Cloudflare account (or use existing).
2. **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Upload **everything** inside `protecht-hub` (html, css, js, assets, robots, sitemap, `_redirects`, `_headers`).
4. After deploy, note the `*.pages.dev` URL and test it.
5. **Custom domains** → add **protecht.shop** (and `www` if you want).
6. Cloudflare shows DNS records — add them at the registrar **or** move nameservers to Cloudflare.

### Option B — Netlify Drop

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the `protecht-hub` folder.
3. Domain settings → add protecht.shop.
4. `netlify.toml` already configures clean URLs and headers.

### Option C — GitHub + Pages / Cloudflare from git

Later: put only this folder in a small repo (not the whole Grok_Build_Sessions tree) and connect CI deploy.

---

## 4. DNS (after domain is registered)

Typical Cloudflare Pages records (exact values come from the host UI):

| Type | Name | Content |
|------|------|---------|
| CNAME | `@` or apex | (Pages target or CNAME flattening) |
| CNAME | `www` | your-site.pages.dev |

Or registrar “point to Netlify” records Netlify shows.

Wait for SSL (often minutes, sometimes up to 24h).

---

## 5. After DNS is live

- [ ] Open https://protecht.shop and click every nav item  
- [ ] Test eBay + Shopify outbound links  
- [ ] Submit sitemap in Google Search Console (new property for protecht.shop)  
- [ ] Optional: 301 from protechtme / protechtus → protecht.shop  
- [ ] Optional: small Shopify header link “Brand / where to buy” → hub  

---

## 6. What we do **not** do day one

- Do not replace Shopify DNS for protechthoist.com until you’re ready to move storefront.  
- Do not build thin SEO farms on every domain.  
- Do not invent GTINs or change eBay ad rates from this site work.

---

## Page map

| URL | File |
|-----|------|
| `/` | index.html |
| `/shop` | shop.html |
| `/custom` | custom.html |
| `/who-we-are` | who-we-are.html |
| `/contact` | contact.html |

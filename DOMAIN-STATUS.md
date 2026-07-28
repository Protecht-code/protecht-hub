# protecht.shop status — 2026-07-28

| Field | Value |
|--------|--------|
| Domain | **protecht.shop** (GoDaddy · Active) |
| Hosting | **GitHub Pages** · repo [Protecht-code/protecht-hub](https://github.com/Protecht-code/protecht-hub) |
| Pages status | **built** |
| CNAME (repo) | protecht.shop |
| HTTPS | Pending cert (enable after DNS propagates) |

## DNS at GoDaddy (set)

| Type | Name | Value |
|------|------|--------|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| CNAME | www | protecht-code.github.io |
| NS | @ | ns57/ns58.domaincontrol.com (default) |

Optional (recommended when convenient): add A records  
`185.199.110.153` and `185.199.111.153` for full GitHub Pages IP set.

## URLs

- **Primary:** https://protecht.shop (after DNS + SSL)  
- **GitHub repo:** https://github.com/Protecht-code/protecht-hub  
- **Interim (if Pages allows):** https://protecht-code.github.io/protecht-hub/  

## Privacy / lock (already on at GoDaddy)

- Domain Privacy: On  
- Transfer Lock: On  
- Contact: Web It Solutions / Jonathon Weber / Davison MI  

## Next (auto after propagation)

1. Wait 5–60 min (sometimes longer) for DNS.  
2. Confirm `nslookup protecht.shop` returns 185.199.x.x  
3. Open http://protecht.shop then enable HTTPS in repo Settings → Pages  
4. Or: `gh api -X PUT repos/Protecht-code/protecht-hub/pages -F https_enforced=true` once cert exists  

## Local

`Website_Design/protecht-hub` · `preview.bat` · http://localhost:5173  

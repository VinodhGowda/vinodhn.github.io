# vinodhn.dev

Single-page personal site. No build step — `index.html` is the deployed artifact.

## Infrastructure

| | |
|---|---|
| Host | Vercel (project `vinodhn-github-io`) |
| DNS | Delegated to Vercel — `ns1.vercel-dns.com`, `ns2.vercel-dns.com` |
| Deploy | Push to `main` → Vercel auto-deploys |
| Build | None. Static `index.html` + `images/` |

The `CNAME` file was a GitHub Pages leftover and has been removed; Vercel ignores it.

## Files

```
index.html         the live site (Dec 2026): AI-native engineering leader positioning
styles.css         shared stylesheet (from redesign-c, plus component classes)
app.js             progressive enhancement only (nav, fade-in, tabs); CSP script-src 'self'
vercel.json        security headers + asset caching
.vercelignore      keeps drafts and local assets out of CLI deploys
robots.txt         allows all, points at the sitemap
sitemap.xml        single URL
images/            og-image, icons (social working files stay local)

Local only (gitignored, never deployed):
proposals/  redesign/  redesign-b/  redesign-c/  _archive/
```

## Colour model

One theme, navy ground. The light/warm/dark toggle is gone.

The five categorical hues of the old design collapse onto the three-colour
palette: `--teal`/`--green` → AIOps green, `--blue`/`--purple` → amber,
`--coral` → LLMOps rust. The variable names are kept so the rest of the
stylesheet didn't need touching.

**Card surfaces are darker than the ground, not lighter.** The palette navy
`#0D1B2A` already sits at the maximum background luminance that keeps the
dimmest accent at 4.5:1, so a raised surface would drop accents below AA.
Cards are recessed and the border does the separating — which is why
`--card-border` runs at 0.75 alpha rather than the original 0.08.

## Two things that will bite you

**1. The CSP pins a hash of the JSON-LD block.**
`vercel.json` allows exactly one inline script, by SHA-256. If you edit the
`application/ld+json` block in `index.html`, the hash stops matching and browsers
silently drop your structured data. Recompute it:

```bash
python3 - << 'EOF'
import re,hashlib,base64
s=re.search(r'<script[^>]*ld\+json[^>]*>(.*?)</script>',
            open('index.html').read(),re.S).group(1)
print("sha256-"+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode())
EOF
```

Paste the result into `script-src` in `vercel.json`.

**2. The palette is a placeholder.**
The five custom properties at the top of the `<style>` block in `index.html`
are a *proposal*, not the real MLOps/AIOps/LLMOps figure colours — those
source files were lost. When you recover the real hexes, replace those five
values and nothing else. Every colour on the page derives from them.

Contrast budget to preserve (WCAG AA is 4.5:1 for body text):

| pair | current |
|---|---|
| `--text` on `--ground` | 14.72:1 |
| `--muted` on `--ground` | 6.71:1 |
| `--green` on `--ground` | 5.09:1 |
| `--amber` on `--ground` | 7.13:1 |
| white on `--rust` | 4.99:1 |
| `--edge` on `--ground` (control borders) | 3.16:1 |

`--rust` is **3.49:1** against the ground, which fails AA as text. It is only
ever used as a filled button with white text. Keep it that way.

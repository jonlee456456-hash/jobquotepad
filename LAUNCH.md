# Launch checklist (owner steps, ~20 minutes)

Everything else is built and tested. These steps need your identity, so only you can do them.

## 1. Put the site online (free)

1. Sign up at github.com. Create a **public** repository named `jobquotepad` (no README).
2. In this folder, run (replace YOURNAME):

   ```
   git remote add origin https://github.com/YOURNAME/jobquotepad.git
   git push -u origin main
   ```

3. In the repo: Settings → Pages → Source: **GitHub Actions**. Then Actions tab → `deploy` → Run workflow.
4. Site is live at `https://YOURNAME.github.io/jobquotepad/`. The `monitor` workflow then checks it every
   6 hours and GitHub emails you if it's down.

## 2. Turn on analytics (free, no cookies)

Cloudflare dashboard → Web Analytics → Add site → copy the token → paste into `site/config.js` as `cfToken`
→ commit and push. (Deploys automatically.)

## 3. Open Pro pre-orders (validation, $0 upfront)

1. Sign up at Lemon Squeezy (handles sales tax as merchant of record) or Gumroad.
2. Product: "Job Quote Pad Pro (pre-order)", $19, digital. Description: copy from `site/pro.html`.
3. **Decide and approve the refund promise** on `site/pro.html` ("full refund if not shipped within 60 days").
   Change or delete it before going live if you don't want that commitment.
4. Paste the checkout link into `site/config.js` as `proUrl` → commit and push.

## 4. Marketing

Post the drafts in `marketing/outreach.md` from your own account, one at a time, following each community's rules.
Submit `https://YOURNAME.github.io/jobquotepad/sitemap.xml` in Google Search Console (free).

## Emergency stop

- Pause monitoring: Actions → monitor → Disable workflow.
- Take site offline: Settings → Pages → Unpublish (or make the repo private).
- Stop sales: unpublish the product in Lemon Squeezy/Gumroad.

## Local preview

`node build.mjs` then `node serve.mjs` → http://localhost:8765

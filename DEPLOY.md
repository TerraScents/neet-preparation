# NEET Prep Platform — Deployment Guide

## File Structure
```
index.html          ← Landing page
sample.html         ← Free preview
payment.html        ← Payment + form
dashboard.html      ← Protected content
styles.css
content.js          ← All chapter content (safe to commit)
script.js           ← App logic (safe to commit)
config.js           ← ⚠️  SECRETS — DO NOT COMMIT (in .gitignore)
config.example.js   ← Template — safe to commit
.gitignore          ← Keeps config.js out of git
```

---

## Option 1: Netlify (Recommended — Free, easiest)

### Step 1 — Set up Git repo (without secrets)
```bash
git init
git add .          # config.js is in .gitignore — safe
git commit -m "Initial commit"
```
Push to GitHub (config.js will NOT be included).

### Step 2 — Deploy on Netlify
1. Go to https://netlify.com → New site from Git
2. Connect your GitHub repo
3. Build command: *(leave blank)*
4. Publish directory: *(leave blank or `/`)*
5. Click Deploy

### Step 3 — Add secrets as Netlify Environment Variables
In Netlify Dashboard → Site Settings → Environment Variables, add:
```
EJS_SERVICE   = service_jlfh69s
EJS_TEMPLATE  = template_ck6af1q
EJS_KEY       = fNe-Kqdx1R-OoBjX2
SHEET_URL     = https://opensheet.elk.sh/1kcm2umb5EvJJ8EgJE9Lx6MB3Y7eNj_J36Yyz5fYfuBw/1
```

### Step 4 — Create netlify.toml + build script
Create `netlify.toml` in root:
```toml
[build]
  command = "node build.js"
  publish = "."
```

Create `build.js`:
```js
const fs = require('fs');
const cfg = `window.APP_CONFIG = {
  EJS_SERVICE:  '${process.env.EJS_SERVICE}',
  EJS_TEMPLATE: '${process.env.EJS_TEMPLATE}',
  EJS_KEY:      '${process.env.EJS_KEY}',
  SHEET_URL:    '${process.env.SHEET_URL}',
};`;
fs.writeFileSync('config.js', cfg);
console.log('config.js generated from env vars');
```

Now config.js is auto-generated from env vars at build time — secrets never in git.

---

## Option 2: Vercel (Also free)

Same as Netlify but:
1. Go to https://vercel.com → New Project → Import from GitHub
2. Add environment variables in Project Settings → Environment Variables
3. Use same `build.js` script above

---

## Option 3: GitHub Pages (No build step — manual)

GitHub Pages does NOT support build steps natively.
**Best approach:** Keep a private repo.

1. Create a **private** GitHub repository
2. Push ALL files including `config.js` (it's private, so safe)
3. In repo Settings → Pages → Source: main branch
4. Your site is live at `https://yourusername.github.io/reponame/`

⚠️ Only safe because repo is **private**. If you ever make it public, remove config.js first.

---

## Option 4: Direct file hosting (simplest, no git needed)

Upload all files including `config.js` to any static host:
- **Hostinger / cPanel** → File Manager → public_html → Upload all files
- **InfinityFree / 000webhost** → Upload files
- **Google Drive** → Not recommended (no HTTPS)

For cPanel hosting:
1. Zip all files
2. Upload zip to `public_html`
3. Extract
4. Site is live at your domain

---

## EmailJS Template Setup

Your EmailJS template (`template_ck6af1q`) must have these variable names:
```
{{from_name}}    — student's name
{{from_email}}   — student's email
{{utr_number}}   — UTR / transaction ID
{{message}}      — full details
```

Make sure "To Email" in template is set to: `tulasi1754@gmail.com`

---

## Google Sheet Setup for UTR Verification

1. Create Google Sheet with column header: `UTR` (exact spelling, capital)
2. Sheet must be published: File → Share → Publish to web → CSV
3. Get Sheet ID from URL: `https://docs.google.com/spreadsheets/d/SHEET_ID/edit`
4. SHEET_URL format: `https://opensheet.elk.sh/SHEET_ID/Sheet1`

When a payment is verified, add the student's UTR to column A.
The dashboard will automatically unlock for that UTR.

---

## Quick Test Checklist

- [ ] Open `index.html` in browser — landing page loads
- [ ] Click "Free Sample" — sample.html opens with blurred locked content
- [ ] Click "Get Access" — payment.html opens with UPI ID
- [ ] Submit payment form — EmailJS sends email to tulasi1754@gmail.com
- [ ] Open `dashboard.html` — lock overlay appears
- [ ] Enter valid UTR — content unlocks
- [ ] Navigate chapters — formulas and PYQs load correctly

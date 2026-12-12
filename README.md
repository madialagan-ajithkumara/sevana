# Sevana: HR & Payroll pitch prototype

A static website (no build step) with:
- `index.html`: marketing site with a live salary calculator (EPF/ETF/APIT), features, compliance, pricing (LKR/USD), FAQ, and a demo request form
- `app.html`: interactive demo workspace
  - **Admin:** overview dashboard, employees, payroll run (editable worksheet, approval flow, CSV and bank-file export), payslips (EN / සිංහල / தமிழ், print to PDF), attendance grid, leave approvals, settings
  - **Employee self-service:** home, my payslips, leave request, profile
  - Direct links: `app.html?role=admin`, `app.html?role=employee`

All data is fictional and lives in the browser only. Nothing is saved.

## Deploy to AWS Amplify Hosting

### Option A: Manual deploy (fastest, no Git)
1. AWS Console → **Amplify** → **Create new app** → **Deploy without Git**
2. App name: `sevana-pitch`, environment: `main`
3. Drag and drop **`sevana-site.zip`** (index.html must sit at the zip root, which it does)
4. **Save and deploy**. You get a URL like `https://main.xxxxxxxx.amplifyapp.com`

### Option B: CLI (scriptable)
```bash
# 1. create the app + branch once
aws amplify create-app --name sevana-pitch --region ap-south-1
aws amplify create-branch --app-id <APP_ID> --branch-name main --region ap-south-1

# 2. upload and deploy the zip
aws amplify create-deployment --app-id <APP_ID> --branch-name main --region ap-south-1
#   -> returns jobId + zipUploadUrl
curl -T sevana-site.zip "<zipUploadUrl>"
aws amplify start-deployment --app-id <APP_ID> --branch-name main --job-id <JOB_ID> --region ap-south-1

# 3. check status
aws amplify get-job --app-id <APP_ID> --branch-name main --job-id <JOB_ID> --region ap-south-1 --query 'job.summary.status'
```

### Option C: Git-connected (auto-deploy on push)
Push this folder to GitHub/CodeCommit and connect it in Amplify. `amplify.yml` is included (no build, serves the repo root).

### Custom domain (optional)
Amplify → App → **Hosting → Custom domains** → add e.g. `demo.clientdomain.lk`. Amplify issues the SSL certificate. Add the CNAME records it shows at the DNS provider.

### Password-protect the pitch (recommended)
Amplify → App → **Hosting → Access control** → Manage access → set a username and password for `main`.

## Before going live (after the pitch)
- **Demo form:** front-end only right now. Connect it to Formspree, an Amplify Function + SES, or the real backend (`assets/js/site.js`, `demoForm` handler)
- **Brand:** "Sevana" is a placeholder name. Search and replace it, then swap `assets/img/logo.svg`
- **Pricing:** placeholder prices in `index.html` (`data-lkr` / `data-usd` attributes)
- **Tax rules:** `assets/js/payroll.js` → `RULES`. Current values are IRD APIT Table 01 from 1 April 2025. Budget 2027 proposes changes from 1 April 2027 (threshold Rs 162,500, a 12% band returns)
- **Contact email:** replace `hello@example.com`

## Edit the colours
`assets/css/site.css` and `assets/css/app.css` → `:root` variables (`--teal`, `--amber`, …).

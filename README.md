CyberSolutions — Static Website (Final Repo)
===========================================

Contents
- index.html, about.html, services.html, projects.html, courses.html, contact.html
- test-saa-c03.html, test-az-400.html, test-gcp.html (practice tests)
- purchase.html (demo checkout placeholder)
- assets/* (css, js, images)
- CNAME (for GitHub Pages custom domain)
- .well-known/security.txt (security disclosure contact)

Important Security Notes (do NOT include secrets in this repo)
- This repository contains only static files. **DO NOT** add API keys, Stripe secret keys, database credentials, or any private secrets to the repository.
- For payment processing (Stripe or similar) you must create a separate backend server. Store secrets in environment variables on the server or the hosting provider's secret manager (never in this repo).
- Remove or update `purchase.html` placeholder before going live; the page is for demo only and does not process payments.

Recommended GitHub settings (manual steps)
1. Create a GitHub repository and push these files to the `main` branch.
2. Enable GitHub Pages (Settings → Pages → Source: `main` branch / root).
3. Add Custom domain: `cybersolutions.top` (Settings → Pages → Custom domain). Ensure "Enforce HTTPS" is enabled.
4. Enable Dependabot alerts & security updates (Settings → Security → Dependabot). This helps track vulnerabilities in dependencies.
5. Enable branch protection (Settings → Branches) for `main` and require PR reviews before merging (prevents accidental pushes of secrets).
6. Enable secret scanning and push protection in GitHub Advanced Security if available for your account.

Server & Payment Integration (overview)
- Use a small Node.js/Express or serverless function to create Stripe PaymentIntents.
- Keep Stripe secret key on the server (ENV), never in client code.
- Use Stripe client to collect card details (Elements) and confirm the PaymentIntent. On server webhooks, verify payments and update your database.
- Validate card brand server-side if you must accept only Visa/Mastercard (check `payment_method.card.brand` in payment intent or charge object).

Security headers & content policies (recommended)
- GitHub Pages cannot set HTTP headers directly. When using a custom host or reverse proxy, set these headers:
  - Content-Security-Policy (CSP) — restrict scripts, styles, images to trusted origins.
  - X-Frame-Options: DENY
  - X-Content-Type-Options: nosniff
  - Referrer-Policy: strict-origin-when-cross-origin
  - Strict-Transport-Security: max-age=31536000; includeSubDomains; preload

Other recommendations
- Use HTTPS everywhere (GitHub Pages supports this) and enable "Enforce HTTPS".
- Monitor site logs and add Cloudflare or WAF if you expect high traffic or need extra protection.
- For user accounts and storing test results, build a secure backend with proper authentication and rate-limiting.
- Regularly backup your repo and any server-side databases.

If you want, I can:
- Add a minimal Node.js server repository with secure Stripe integration (no keys included) and example webhook handlers.
- Implement user accounts with hashed passwords or OAuth and connect purchases to account access (requires server + DB).


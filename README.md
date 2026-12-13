# Mathf5

Maths lessons and unlimited practice for Grades 1 to 10. A static website: plain HTML, CSS and JavaScript, no build step.

Live address: https://mathf5.com

## Files

- `index.html`, `css/`, `js/` : the website
- `CNAME` : tells GitHub Pages the domain (mathf5.com)
- `worker/tutor-worker.js` : the small server for the "Ask for help" AI helper (runs on Cloudflare, not on GitHub)

## Put the site online (GitHub Pages)

1. Create a repository on GitHub (for example `mathf5`). Public repositories get free Pages hosting.
2. Upload everything in this folder to the repository's main branch. The files must sit at the top level, not inside another folder.
3. In the repository, open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. Under "Custom domain" enter `mathf5.com` and save. Do this before changing DNS.
5. In Cloudflare, open the domain, then DNS, and add these records. Set each one to "DNS only" (grey cloud) while GitHub issues the certificate:
   - Four `A` records, name `@`, values `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One `CNAME` record, name `www`, value `YOUR-GITHUB-USERNAME.github.io` (no repository name)
6. Wait for the DNS check in GitHub's Pages settings to pass (it can take up to 24 hours), then tick "Enforce HTTPS".

## Turn on the AI helper

The helper cannot work from the website alone, because a website cannot keep an API key secret.

1. In the Anthropic Console, create an API key and set a **monthly spending limit** first.
2. In Cloudflare, create a Worker and paste in `worker/tutor-worker.js`.
3. In the Worker's Settings, add the secret `ANTHROPIC_API_KEY` and a text variable `ALLOWED_ORIGINS` with the value `https://mathf5.com,https://www.mathf5.com`.
4. Add a Rate Limiting binding named `RATE` to limit each visitor.
5. Copy the Worker's address into `ENDPOINT` at the top of `js/tutor.js`, upload the change to GitHub, and test with a few questions.

Until `ENDPOINT` is filled in, the helper button stays hidden on the live site.

## Contact form

Put the address of a form service (for example Formspree or Web3Forms) into `CONTACT_ENDPOINT` near the top of `js/app.js`, or a public email address into `CONTACT_EMAIL`.

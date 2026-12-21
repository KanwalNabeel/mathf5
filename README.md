# Mathf5

Maths lessons and unlimited practice for Grades 1 to 10. A static website: plain HTML, CSS and JavaScript. Only the 3D landing scene has a build step (see "The landing page" below); everything else is edited and uploaded as it is.

Live address: https://mathf5.com

## Files

- `index.html`, `css/`, `js/` : the website
- `landing/landing.js` : the built 3D landing scene (generated, do not edit by hand)
- `src-landing/` : the source of that scene (React, react-three-fiber, ShaderGradient, Motion)
- `worker/tutor-worker.js` : the small server for the "Ask for help" AI helper (runs on Cloudflare, not on GitHub)
- `worker/contact-worker.js` : the small server behind the contact form (runs on Cloudflare, not on GitHub)
- `CNAME` : tells GitHub Pages the domain. Add it once mathf5.com is bought and connected; it is not in the repository yet.

## The landing page

The home page opens with a looping scene: one cube lands, spins, opens into 27 cubes, closes, then plays the volume lesson in the background and returns. It is built from `src-landing/` into the single file `landing/landing.js`, which loads only on the home page.

To change it:

1. Install Node.js, then in a terminal: `cd src-landing`, `npm install`, `npx vite build`. This rewrites `../landing/landing.js`.
2. Change the version tag in the two places that load it (`landing.js?v=...` in `js/app.js` and `landing.css?v=...` in `index.html`), so browsers fetch the new copy. Then upload the changed files.

Notes:
- The captions, timing and cube movement live in `src-landing/src/timeline.js` and `Scene.jsx`; the text and buttons in `src-landing/src/Landing.jsx`; the opening animation in `src-landing/src/motion.js`; the look in `css/landing.css`.
- Visitors who turn on Data Saver, or whose device reports 2 GB of memory or less, get a plain text-and-buttons hero and never download the 1.7 MB scene. People who ask their device to reduce motion get a still cube.
- The Start learning and Continue buttons stay on screen during the whole loop.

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

The form on the About page posts to a small Cloudflare Worker (`worker/contact-worker.js`). The Worker checks the visitor with Cloudflare Turnstile and sends the message with Resend, so no secret key is ever in the website.

1. In Cloudflare, create a Worker and paste in `worker/contact-worker.js`.
2. In the Worker's Settings, add these as **Secrets**: `TURNSTILE_SECRET`, `RESEND_API_KEY` (a key that can only send email) and `TO_EMAIL` (the inbox that receives messages). Optional plain variable: `FROM_EMAIL`. Optional KV binding named `RL` for exact rate limits.
3. Put the Worker's address and the public Turnstile site key at the top of `js/app.js`.
4. Add the live domain to the Worker's allowed origins (`ALLOWED_ORIGINS` and `ALLOWED_HOSTNAMES` at the top of the Worker) and to the Turnstile widget's hostnames. When mathf5.com is connected, verify the domain in Resend and set `FROM_EMAIL`.

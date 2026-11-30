# SANRAY Heaven Care — Netlify Deployment Package

This package contains the complete responsive website, all client images, the Netlify Forms inquiry setup, and the secure Gemini AI chatbot backend (`netlify/functions/chat.mjs`).

## Folder Structure
- `index.html` — Complete landing page, service detail flight views, NDIS info, Inquiry Form, Contact Us, and AI Chatbot UI
- `assets/` — SANRAY Heaven Care logo and photography
- `netlify.toml` — Netlify build & functions configuration
- `netlify/functions/chat.mjs` — Secure server-side Gemini API proxy

## How to Deploy on Netlify (with Live Gemini Chatbot)

1. **Unzip** this folder on your computer.
2. **Deploy to Netlify:**
   - **Recommended (for Netlify Functions):** Push the unzipped folder to a GitHub repository, then in Netlify click **Add new site -> Import an existing project** and select the repo. (Or use Netlify CLI: `npm i -g netlify-cli` then run `netlify deploy --prod` inside the folder.)
   - Note: Plain static drag-and-drop without a build/function deploy only serves static files; using Git or Netlify CLI ensures `netlify/functions/chat.mjs` is deployed and active.
3. **Add your Gemini API Key securely:**
   - In your Netlify dashboard, go to **Site configuration -> Environment variables**.
   - Click **Add a variable** -> Key: `GEMINI_API_KEY` -> Value: *(paste your Gemini API key from Google AI Studio)*.
   - Optional: You can also set `GEMINI_MODEL` (defaults to `gemini-2.5-flash`) or `GEMINI_API_URL` if using a custom endpoint.
   - Trigger a quick **Deploys -> Trigger deploy** so the function picks up the new variable.
4. **Enable Inquiry Form Email Notifications:**
   - In Netlify, go to **Forms -> Form notifications -> Add notification -> Email notification**.
   - Select form `inquiry` and enter `admin@sanrayheavencare.com.au`.
5. **Connect Custom Domain:**
   - Go to **Domain management** in Netlify to connect `sanrayheavencare.com.au` and enable free HTTPS/SSL.123

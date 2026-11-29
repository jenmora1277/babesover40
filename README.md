# babesover40.com

The Babes Over 40 website. It replaces Wix.

| | What it is | Cost |
|---|---|---|
| Site | [Astro](https://astro.build) static site. Pages are plain HTML, so they load fast and Google reads everything. | Free |
| Hosting | [Netlify](https://www.netlify.com): builds the site from this repo on every change, with free HTTPS | Free tier |
| Admin | [Sveltia CMS](https://github.com/sveltia/sveltia-cms) at `/admin/`: Jenn edits events, posts and site text | Free |
| Sign-ups | Netlify Forms: the Inner Circle form on every page | Free up to 100 a month |
| Tickets | A Stripe Payment Link (or Eventbrite/Luma) pasted into each event | Stripe: 2.9% + 30¢ per ticket |
| Domain | babesover40.com | About $12–20 a year |

Docs:

- **[docs/EDITING-GUIDE.md](docs/EDITING-GUIDE.md)**: for Jenn. How to add events and write posts.
- **[docs/SEO-PLAN.md](docs/SEO-PLAN.md)**: what's built in, keyword targets, and the monthly to-do list.
- **Launch steps**: below.

---

## Launch: from Wix to the new site

Do these in order. Wix keeps running the whole time, and nothing changes for visitors until step 6.

### 0. Before anything: export from Wix

Wix holds data the new site doesn't have yet. In the Wix dashboard:

1. **Contacts → ⋯ → Export**: everyone who joined the Inner Circle or bought a ticket. Save the CSV.
2. **Events → each event → Guests → Export**, if she wants past guest lists.
3. **Domains**: note whether babesover40.com was **bought through Wix** or somewhere else (GoDaddy, Squarespace, etc.). Step 6 depends on it.

### 1. Put the code on GitHub (5 min)

1. Create a free GitHub account for Jenn at github.com if she doesn't have one. She uses it to sign in to the admin.
2. Create a **private** repository named `babesover40`, then push this folder to it:

   ```bash
   git remote add origin https://github.com/OWNER/babesover40.git
   git push -u origin main
   ```

3. If the repo is under your account, add Jenn under **Settings → Collaborators** with write access.
4. In `public/admin/config.yml`, change `repo: REPLACE-WITH-GITHUB-OWNER/babesover40` to the real owner/name. Commit and push.

### 2. Create the Netlify site (5 min)

1. Sign up at netlify.com with GitHub.
2. **Add new project → Import an existing project → GitHub →** pick `babesover40`.
3. The build settings come from `netlify.toml` (command `npm run build`, folder `dist`). Click **Deploy**.
4. In a minute or two the site is live at something like `babesover40.netlify.app`. Click through every page.

### 3. Turn on the sign-up form (2 min)

1. Netlify → the project → **Forms → Enable form detection**, then **Deploys → Trigger deploy**.
2. A form called `inner-circle` appears under Forms. Submit a test from the live site.
3. **Forms → Form notifications → Add notification → Email** to babesover40@gmail.com, so Jenn gets an email for every new member.
4. Later, when the list grows: connect Netlify Forms to Mailchimp, Flodesk or Kit through Zapier, or export the CSV, so she can send a newsletter to everyone at once. Import the Wix contacts from step 0 into that same tool.

### 4. Turn on the admin login (10 min)

The admin signs in with GitHub through Netlify's built-in login service.

1. On GitHub: **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Application name: `B40 Admin`
   - Homepage URL: `https://www.babesover40.com`
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   - Create it, then **Generate a new client secret**. Copy the Client ID and secret.
2. In Netlify: **Project configuration → Access & security → OAuth → Install provider → GitHub**, then paste the ID and secret.
3. Go to `https://<your-site>.netlify.app/admin/`, click **Sign In with GitHub**, and you should see Events, Journal, Site text and Policy pages.

### 5. Set up ticket sales (15 min, once)

Wix Events handled payments before. Now each event has a **Ticket link** field, and the "Reserve a spot" button goes there.

- **Recommended: Stripe Payment Links.** Create a free Stripe account, then for each event **Payment Links → New**: product name = event name, price, **Limit the number of payments** = number of spots, and turn on **Collect customers' names** and **phone numbers**. Paste the `https://buy.stripe.com/...` link into the event in the admin. The money goes to her bank, and she gets an email for each sale.
- Alternatives: Eventbrite or Luma (they handle guest lists and reminders but charge more), or keep Zelle. With Zelle, leave Ticket link empty, and the button reads "Get the invitation first".

### 6. Point babesover40.com at Netlify (15 min, then up to 24h to spread)

1. Netlify → **Domain management → Add a domain → `www.babesover40.com`**. Netlify adds `babesover40.com` too and makes `www` the main address.
2. Netlify shows the DNS records to create. Usually:
   - `A` record, host `@`, value `75.2.60.5`
   - `CNAME` record, host `www`, value `<your-site>.netlify.app`
3. Where to change them:
   - **If the domain was bought through Wix:** Wix → **Domains → babesover40.com → ⋯ → Manage DNS records**. Replace the existing `A` record for `@` and the `CNAME` for `www` with the ones above. **Don't touch MX or TXT records** if any exist (those are email).
   - **If it was bought elsewhere:** change the same two records at that registrar.
4. Wait until Netlify shows the domain as verified and has issued the free HTTPS certificate. That usually takes under an hour.
5. Check that the old links now redirect (they're set up in `public/_redirects`):
   - `babesover40.com/event-details/yacht-pilates` → `/events/yacht-pilates/`
   - `babesover40.com/post/babes-over-40-spinning-event` → `/journal/babes-over-40-spinning-event/`
   - `babesover40.com/blog` → `/journal/`

### 7. Tell Google (15 min)

1. [Google Search Console](https://search.google.com/search-console): **Add property → Domain → babesover40.com**, then verify with the TXT record it gives you, added in the same DNS screen as step 6.
2. **Sitemaps →** submit `https://www.babesover40.com/sitemap-index.xml`.
3. **URL Inspection →** paste the home page and `/events/`, then **Request indexing**.
4. [Bing Webmaster Tools](https://www.bing.com/webmasters): **Import from Google Search Console** (one click). Bing also feeds ChatGPT and Copilot search.

### 8. Optional: daily refresh

The site rebuilds every time Jenn saves. To also roll finished events into "Where we've been" every morning:

1. Netlify → **Project configuration → Build & deploy → Build hooks → Add build hook** (name it "daily"), then copy the URL.
2. GitHub repo → **Settings → Secrets and variables → Actions → New secret**, name `NETLIFY_BUILD_HOOK`, and paste the URL.

`.github/workflows/daily-rebuild.yml` does the rest. Visitors see finished events move on their own even without this; it mainly keeps Google's event data current.

### 9. Cancel Wix (two weeks later)

Once the domain has been on Netlify for a couple of weeks, Search Console shows pages indexed, and the contacts are exported, cancel the Wix **site plan**. If the domain was bought through Wix, keep paying for the **domain** at Wix, or transfer it out (Domains → Transfer away from Wix, then use Cloudflare, Porkbun or Netlify as the new registrar). The domain subscription is separate from the site plan.

---

## Developing

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

- Content: `src/content/events/*.md`, `src/content/posts/*.md`, `src/content/pages/*.md`
- Site text and links: `src/data/site.json`, `src/data/testimonials.json`
- Images: `src/assets/uploads/` (Astro makes the resized WebP versions)
- Admin fields: `public/admin/config.yml` (keep it in sync with `src/content.config.ts`)
- Old Wix URL redirects: `public/_redirects`

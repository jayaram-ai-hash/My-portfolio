# Portfolio (Stage 1)
## Deploy from an Android phone
1. Unzip. On github.com (Chrome, "Desktop site"), create a repo and upload the files, keeping the `src` and `public` folders. A GitHub Codespace terminal can also unzip an uploaded zip.
2. On vercel.com, import the repo (Vite is detected).
3. Get a free access key at web3forms.com, add it in Vercel as `VITE_WEB3FORMS_KEY`, redeploy.
4. Send yourself a test message.
## Update content
Edit `src/content.ts` on GitHub and commit. Vercel republishes automatically.
Images and CV go in `public/`.
## Run locally
npm install && npm run dev
## Next stages
2: Supabase auth, database, storage, admin dashboard. 3: SEO files, 404, PWA, extra effects.

# Admin dashboard setup (works in a phone browser)
1. Create a project at supabase.com. In SQL Editor, run `supabase/schema.sql`.
2. Authentication: turn off new sign-ups, then add your user (email and strong password).
3. SQL Editor: `insert into admins select id from auth.users where email = 'YOUR_EMAIL';`
4. In Vercel add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Project Settings, API), then redeploy. Never use the service_role key.
5. Open `yoursite.vercel.app/admin`, edit, Save draft, Preview, Publish.
Once published from admin, dashboard content overrides `src/content.ts`.
Test: sign in, upload an image, publish, send a contact message, check Inquiries.

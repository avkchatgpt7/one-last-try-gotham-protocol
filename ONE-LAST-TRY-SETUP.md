# One Last Try — project setup guide

This ZIP is a finished project source package. GitHub, Netlify and Supabase still need to be created and connected in your accounts. No deployment or live cross-device sync has happened yet.

## 1. Create a new GitHub repository

1. Sign in to GitHub and choose **New repository**.
2. Name it `one-last-try-gotham-protocol`; choose Private or Public as you prefer.
3. Do not initialize it with a README, license or `.gitignore`.
4. Unzip this project ZIP on your Mac. Open Terminal in the unzipped `Gotham-Protocol-main` folder and run:

```sh
git init
git add .
git commit -m "Build One Last Try study planner"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/one-last-try-gotham-protocol.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. GitHub may ask you to authenticate in the browser or with its GitHub Desktop app.

## 2. Create a new Supabase project

1. In Supabase, create a new project named `one-last-try-gotham-protocol` and save its database password securely.
2. Open **SQL Editor**, create a query, paste the complete contents of `supabase/schema.sql`, and run it. This creates the save table and owner-only row-level security policies.
3. In **Project Settings → API** (or **API Keys**), copy the Project URL and the public `anon`/publishable key. Never use a `service_role` or secret key in this browser app.
4. In **Authentication → URL Configuration**, set the Site URL to the eventual Netlify URL. Add that same URL to the allowed redirect URLs. If email confirmation is on, confirm the account email before signing in.

## 3. Create a new Netlify site

1. In Netlify, choose **Add new site → Import an existing project** and connect the new GitHub repository.
2. Use the repository root as the base directory. Build command: `npm ci && npm run build`. Publish directory: `dist`. These values are also in `netlify.toml`.
3. In **Site configuration → Environment variables**, add:
   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = your public anon/publishable key
4. Deploy the site. Open its Netlify URL and select **Cloud setup** in the app to create an account or sign in.
5. Return to the app's **Home screen setup** guide on each device to add it to the iPhone/iPad Home Screen if desired.

For local development, copy `.env.example` to `.env.local`, fill those same two values, then run `npm ci` and `npm run dev`. Do not commit `.env.local`.

## 4. Verify sync on MacBook, iPhone and iPad

After the Netlify site is deployed and the environment variables are set:

1. Open the exact same Netlify URL on the MacBook, iPhone and iPad.
2. Create/sign in to the same Supabase account on each device.
3. On the MacBook, complete one easy task and wait for the “Progress backed up to the cloud” message.
4. On the iPhone or iPad, wait for the next cloud check (up to about 12 seconds) or tap **Sync now**. Confirm that the same task is checked.
5. Uncheck that task on one device, sync, then confirm that it becomes unchecked on the other device. This checks both completion and removal merging.
6. Add a field note on one device and confirm it appears on another.

This verification is the point at which you can confirm live sync for your own deployment. Until you finish it, the app continues to save locally on each device and the setup is not considered live.

## If the repo is already unzipped

From the project directory, `git init` and the commands above are enough. Keep `src/data/oneLastTry.json`, `supabase/schema.sql`, `netlify.toml` and the existing design assets together in the repository. Do not upload a `node_modules` folder.

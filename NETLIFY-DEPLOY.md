# New Netlify site setup

Use the new-site instructions in [ONE-LAST-TRY-SETUP.md](./ONE-LAST-TRY-SETUP.md). The site must be imported from the new GitHub repository and use the build command `npm ci && npm run build` with `dist` as its publish directory. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as Netlify environment variables before deploying. This project has not been deployed or connected to a live Supabase project.

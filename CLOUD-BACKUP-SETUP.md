# Supabase cloud backup setup

Follow the Supabase and Netlify steps in [ONE-LAST-TRY-SETUP.md](./ONE-LAST-TRY-SETUP.md). The app uses Supabase Auth and the `public.gotham_saves` table with row-level security from `supabase/schema.sql`. Provide only the public anon/publishable key to the browser app; never put the `service_role` or a secret key in Netlify variables.

Cloud sync is not configured in this project package. Once configured, use the same Netlify URL and same Supabase account on each device. The app polls remote progress every 12 seconds and uploads local changes after a short debounce. Verify a check, uncheck and note across devices before relying on live sync.

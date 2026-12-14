# StudySprint

A flashcard app: create decks of cards, then study a deck with Leitner boxes so
your weakest cards come up first. No login: each browser keeps its own decks via
an anonymous cookie.

Built with Next.js (App Router, TypeScript), Tailwind, Supabase Postgres and Vitest.

> **Status: work in progress.** You can create decks and see them listed on the
> home page. Cards and study mode are being built one ticket at a time.

## Local setup

You need Node.js and npm, plus your own [Supabase](https://supabase.com) project.

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Create your local env file** by copying the example:

   ```bash
   cp .env.example .env.local
   ```

   `.env.local` is git-ignored. Never commit it, and never paste its values into
   an issue, a chat or a log.

3. **Fill in two values** in `.env.local`. Find them in your Supabase project's
   API settings (the dashboard layout changes, so look for the project URL and
   the API keys):

   - `SUPABASE_URL`: the project URL.
   - `SUPABASE_SECRET_KEY`: the secret key (not the publishable/anon key).

   Both are server-only: neither is ever exposed to the browser, and the secret
   key must never reach client code.

4. **Create the tables, once.** Open the Supabase **SQL Editor**, paste the whole
   of [`db/schema.sql`](db/schema.sql) and run it. Both `decks` and `cards`
   should then appear in the **Table Editor**. Row-level security is enabled with
   no policies, so only the server (using the secret key) can read or write.

5. **Start the app**

   ```bash
   npm run dev
   ```

   Open <http://localhost:3000>.

### Production build

```bash
npm run build
npm start
```

This serves the production build on <http://localhost:3000>.

## Scripts

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server                 |
| `npm run build` | Create a production build            |
| `npm start`     | Serve the production build           |
| `npm run lint`  | Run ESLint                           |
| `npm test`      | Run the Vitest suite                 |

# Astro (with Supabase) Starter Kit

I created this as a shortcut for myself so that I didn't need to set up auth every single time I started a new side project that I'll never finish.

This was built by following the guide here (https://docs.astro.build/en/guides/backend/supabase/) and then tinkering to try and reduce the amount of boilerplate I'd need to write.

## Quickstart

Create a .env file in the root of the projet and add...

```
SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Then run...

```
npm install
npm run dev
```

Navigate to `/dashboard` and you'll be prompted to login/register. Once you do this, and confirm your email, you'll see your email address on the dashboard page.

The rest of this file came with the basic Astro template.

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

# CORI website

Standalone CORI website with the original navy, blue and cyan branding, detailing imagery, Contact Us page, CORI-only assistant and WhatsApp contact links.

The website source is in [`cori-site/`](cori-site/). See its [README](cori-site/README.md) for setup and assistant configuration.

## Local preview

```sh
cd cori-site
npm start
```

Open http://localhost:8081. Requires Node.js 22 or newer; no dependency installation is needed.

The built-in assistant answers CORI questions without an API key. Optional AI configuration belongs in a local `.env` file, never in browser assets. WhatsApp messages open as drafts for visitors to send themselves.

## Netlify

Connect this GitHub repository and deploy `main`. `netlify.toml` sets the publish directory to `cori-site/dist` and deploys the assistant functions separately. If the Netlify base directory is set to `cori-site`, the matching config inside that directory uses `dist` instead. Leave the build command empty.

For a manual drag-and-drop deployment, upload the **contents of `cori-site/dist`**, with `index.html` at the top level. A manual static upload supports the website, WhatsApp links and built-in CORI guide; use the Git-connected deployment for the optional AI functions.

Optional `OPENAI_API_KEY` and `OPENAI_MODEL` values must be set in Netlify environment variables with Functions scope, then redeployed. The site works without those values using its built-in CORI-only guide.

## Static hosting

Upload the contents of `cori-site/dist/` to any standard web host. The built-in guide works on static hosting; the optional AI integration requires the Node server.

## Vercel

Vercel configuration is included for either repository root (`.`) or `cori-site` as the project's Root Directory. Both configurations select **Other** as the framework, skip installation/build commands, serve the appropriate `dist/` directory as static files and expose the assistant API as functions under `/api/`. The local `npm start` server is not a Vercel entry point.

After pushing, redeploy the latest commit. Optional AI credentials (`OPENAI_API_KEY`, `OPENAI_MODEL`) belong in Vercel environment variables. The site and built-in CORI guide work without them.

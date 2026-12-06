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

## Static hosting

Upload the contents of `cori-site/dist/` to any standard web host. The built-in guide works on static hosting; the optional AI integration requires the Node server.

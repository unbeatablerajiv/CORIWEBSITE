# CORI website

Standalone, responsive website for CORI — Empowering Detailers, built with HTML, CSS and JavaScript. No Salesforce runtime or hosting service is required.

## Preview

From this directory run `python3 -m http.server 8080 --directory dist`, then open http://localhost:8080.

## Branding and content

The current logo uses the user-supplied `CORI LOGO FD LIGHT.png`, trimmed to its visible artwork with transparency preserved. Favicons use the blue circular mark from that same artwork, with SVG, 32px PNG and Apple touch icon variants. Colors match the existing employee portal: `#020C20`, `#071A33`, `#1677FF`, `#00C2FF`, `#16C79A`, and white. Platform sections are based on existing custom Lightning component metadata. No business records or credentials are included.

The dashboard is an explicitly labelled illustration using sample data. The interactive tour explains workflows; it is not connected to Salesforce. Fonts use Google Fonts with system fallbacks.

The detailing gallery uses three original AI-generated illustrative images: machine polishing, ceramic coating application and interior brush cleaning. These are not photographs of an actual CORI workshop. Optimized JPEG assets are stored locally in `dist/assets/`, use descriptive alt text, and load lazily.

## Files

- `dist/index.html`: website content
- `dist/styles.css`: responsive styles and brand tokens
- `dist/app.js`: product tour and mobile navigation
- `dist/assets/`: original logo and favicon

No build step or dependencies are required.

## Hosting

Upload the contents of `dist/` to your web host's public directory. Keep `index.html`, `styles.css`, `app.js`, and `assets/` together. The site can be served by any standard static web server, including Apache or Nginx, under your own domain.

The earlier private preview is separate from this local project. No further ChatGPT Sites publication is configured or needed.

## Contact page

`dist/contact.html` displays the supplied email `admin@cori.co.in` and phone `9117241111`, with email and phone links. Its form validates the visitor’s fields and prepares a mailto draft using `dist/contact.js`. Visitors send the message from their own email app; no server-side submission or storage is configured. No address is displayed because none was supplied.

## CORI assistant and WhatsApp leads

The floating CORI Assistant appears on both pages. On a static host (including the original port 8080 preview), it labels itself as a CORI platform guide and answers questions about CORI’s features and contact information. It does not pretend to provide live AI answers when no AI connection is configured.

For live AI, use the optional Node 22+ server:

1. Copy `.env.example` to `.env` locally.
2. Set `OPENAI_API_KEY` and `OPENAI_MODEL` to your own API key and an available text model. Never place these values in `dist/` or commit `.env`.
3. Run `npm start` and open http://localhost:8081. No npm dependencies are needed.
4. For a conventional Node host, set `HOST=0.0.0.0` and its required `PORT`, or reverse-proxy your domain to the Node process. A static-only host cannot run the AI endpoint. Use HTTPS in production.

The server calls the OpenAI Responses API with `store: false`, validates request size and conversation roles, uses a request timeout, restricts browser requests to the same origin, and caps requests per client IP. Behind a reverse proxy, the built-in limit applies to the proxy address; configure additional request and spend limits at your host before public release. The name and phone fields are not included in API requests; visitor-written chat questions are sent to the AI provider when live AI is enabled. No chat or lead records are stored by this server.

The lead form asks for name, phone and agreement to share the details. It opens `https://wa.me/919117241111` with the visitor's name, phone and latest question in the message. The visitor must press Send in WhatsApp. There is no automatic delivery, WhatsApp API account requirement, or false delivery confirmation. The destination uses India’s +91 country code with the supplied 9117241111 number. No message has been sent during implementation or testing.

The assistant is restricted to approved CORI information. Live AI classifies the enquiry into a known CORI topic; the server returns its approved answer, rather than arbitrary generated text. General detailing advice and other topics receive a CORI-only redirect. The same approved answers are used by the static fallback.

Run `npm test` for server integration tests using mocked AI responses. Live AI still needs credentials and a configured model; no paid API call is needed for these tests.

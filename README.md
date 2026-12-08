
  # Luxury Interior Brand Design

  This is a code bundle for Luxury Interior Brand Design. The original project is available at https://www.figma.com/design/gks4XbL8shCDGztdCWacbq/Luxury-Interior-Brand-Design.

## Running the website and assistant

Install dependencies with `npm install`, then run `npm run dev`. The command starts the Vite frontend and the Node assistant API together. The API listens on port `8787` by default; set `ASSISTANT_API_PORT` to change it.

The assistant uses an OpenAI-compatible chat-completions provider from the Node server. Configure these server-side values in `.env` or the hosting environment:

- `AI_API_KEY`: secret provider key. Never prefix this value with `VITE_`.
- `AI_BASE_URL`: provider API base URL (defaults to `https://api.openai.com/v1`).
- `AI_MODEL`: provider model name (defaults to `gpt-4o-mini`).
- `ALLOWED_ORIGINS`: optional comma-separated allow-list for a separately hosted frontend.
- `PORT`: production Node server port.

The assistant sends the current conversation history and the published carpet catalogue to the provider. Conversation history stays in the current page session; this site does not save a chat transcript. The provider receives messages to generate replies, and its own retention is governed by that provider's terms. The server validates messages, limits request size and frequency, and keeps provider credentials out of browser code. If `AI_API_KEY` is absent or the provider cannot respond, the interface says so and offers direct human contact rather than returning scripted answers.

For production, run `npm run build` and then `npm start` on a Node host. This server serves the built website and `/api/assistant/*` on the same origin. If hosting the frontend separately, set the public `VITE_ASSISTANT_API_URL` to the backend base URL and configure `ALLOWED_ORIGINS` on the backend.

Run the assistant API contract tests with `npm run test:assistant`. They exercise 20 English, Hinglish, product, measurement, follow-up, and unknown-question inputs through a mocked provider. A live conversational test requires a valid provider key and is not simulated by these tests.

## Carpet assistant contact settings

The floating assistant uses the published Krishna Enterprises WhatsApp, phone, and email contacts by default. Override these public contact details with Vite environment values:

- `VITE_WHATSAPP_NUMBER`: WhatsApp number in international format using digits only (defaults to `919319106111`).
- `VITE_BUSINESS_PHONE`: phone number for direct calls (defaults to `+919625852201`).
- `VITE_BUSINESS_EMAIL`: email for direct enquiries (defaults to `jhakrishna2711@gmail.com`).

Add these public values to `.env` and restart the development server. Callback details are not delivered or saved because no callback backend is configured.
  
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Booking inquiry email

The booking form lets the visitor choose a delivery method. Email submissions are sent to `/api/send-booking`, which is served by Vercel or rewritten to the Netlify Function, and delivered to the address in `src/utils/email.js`. WhatsApp bookings open a prefilled message to Ansa; the visitor reviews and presses Send.

In your hosting provider's project settings, add these environment variables:

- `GMAIL_USER`: the Gmail account authorized to send booking notifications.
- `GMAIL_APP_PASSWORD`: an app password for that account. Google 2-Step Verification must be enabled.

Use an app password, not the account password. Keep both values in the provider's environment-variable settings; never commit them or expose them through a `VITE_` variable. On Vercel, add them under **Project Settings → Environment Variables** for each environment you deploy, then redeploy. The notification is sent using Gmail SMTP, and replies go to the visitor’s email address.

Netlify build and function settings are in `netlify.toml`. For local testing, use `npx netlify-cli dev`; plain `npm run dev` does not run Netlify Functions.

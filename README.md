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

The booking form submits directly to a Netlify Function, which emails the inquiry to the address in `src/utils/email.js`. Phone numbers and email addresses are both accepted as reply contacts. The visitor does not need to open WhatsApp or an email app.

In the Netlify site dashboard, add these environment variables for the function:

- `GMAIL_USER`: the Gmail account authorized to send booking notifications.
- `GMAIL_APP_PASSWORD`: an app password for that account. Google 2-Step Verification must be enabled.

Use an app password, not the account password. Keep both values in Netlify’s environment-variable settings; never commit them or expose them through a `VITE_` variable. Redeploy after setting them. The notification is sent using Gmail SMTP, and replies go to the visitor’s email address when they provided one.

Netlify build and function settings are in `netlify.toml`. For local testing, use `npx netlify-cli dev`; plain `npm run dev` does not run Netlify Functions.

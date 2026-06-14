Contact endpoint example

This folder contains a minimal Express server that accepts the contact form fields via a POST to `/api/contact`.

Quick start:

1. node (>=14) installed
2. cd backend/contact-example
3. npm init -y
4. npm install express multer
5. node index.js

Use the resulting URL as your form endpoint (e.g. `https://your-host/api/contact`). The server currently logs submissions to the console; integrate SendGrid/Mailgun/AWS SES or persist to a DB for production.

Deployment tips:
- Vercel: create an API function wrapper or use a serverless target.
- Heroku: deploy the folder as a Node app.
- Azure Functions: convert the handler to an HTTP-triggered function.

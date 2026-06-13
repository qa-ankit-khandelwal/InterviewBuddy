# QA Buddy — Interview Prep Tool

An AI-powered QA interview preparation tool built as a static web app.

## Project Structure

```
qa-buddy/
├── index.html      ← Main app
├── style.css       ← All styles
├── app.js          ← Questions + logic
├── vercel.json     ← Vercel deployment config
└── README.md
```

## Deploy to Vercel (Drag & Drop)

1. Go to [vercel.com](https://vercel.com) and sign in (or create a free account)
2. On your Vercel dashboard, click **Add New → Project**
3. Click **"Browse"** or drag the entire `qa-buddy` folder into the upload area
4. Vercel auto-detects it as a static site — click **Deploy**
5. Your app is live in ~30 seconds at a `*.vercel.app` URL

## Deploy via VS Code (Vercel CLI)

1. Open the `qa-buddy` folder in VS Code
2. Open the terminal (`Ctrl+\``)
3. Install Vercel CLI: `npm install -g vercel`
4. Run: `vercel`
5. Follow the prompts — done!

## Features

- 23 curated QA interview questions across 6 categories
- AI-powered answer feedback (via Claude API)
- "Ask anything" mode for any QA concept
- Quick chips for common questions
- Progress tracker
- Fully responsive

## Notes

- No build step required — pure HTML/CSS/JS
- Uses the Anthropic Claude API (already wired in)
- Works on all modern browsers

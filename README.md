# Finance Republic

> Curated intelligence from across Indian finance

A personal research aggregator and portfolio project — pulling signal from news, Telegram, research reports, academic papers, YouTube, and Twitter into a single distraction-free feed, with an AI-powered "Who Said What" analyst synthesis panel.

---

## Features

- **7 content tabs** — News, Telegram, Reports, Papers, YouTube, Twitter, Companies
- **Desk filters** — India, World, Indie Voices, Official Channels
- **Live search** — filter across titles, summaries, tags, and sources
- **Bookmarks** — save articles across sessions (localStorage)
- **Who Said What** — Claude-powered AI panel that synthesizes analyst views on any stock/sector/theme
- **Keyboard navigation** — `/` search, `J/K` navigate, `1-7` tabs, `H` home
- **Fully static** — no backend required; deployable to GitHub Pages for free

---

## Setup

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/finance-republic.git
cd finance-republic
```

### 2. Configure your Anthropic API key

The "Who Said What" panel calls the Anthropic API. To enable it:

1. Get your API key from [console.anthropic.com](https://console.anthropic.com)
2. Open `js/app.js`
3. The API call is in the `callWSW()` function around line 180
4. **For local testing**: You can add a header `"x-api-key": "YOUR_KEY"` temporarily
5. **For production**: Use a serverless function (Vercel/Netlify Functions) to proxy the API call and keep your key secure

> ⚠️ Never commit your API key directly to a public GitHub repo.

### 3. Add your own content

Edit `js/data.js` to add real articles. Each article follows this schema:

```javascript
{
  id: 1,                          // unique number
  type: "news",                   // news | telegram | reports | papers | youtube | twitter | companies
  desk: "india",                  // india | world | indie | official
  source: "ET Markets",           // publisher name
  title: "Your article title",
  summary: "Brief description",   // optional
  url: "https://...",             // link to original
  time: "10:42 AM",               // display time
  tags: ["Tag1", "Tag2"]          // topic tags
}
```

### 4. Deploy to GitHub Pages

1. Push to GitHub
2. Go to **Settings → Pages → Source → GitHub Actions**
3. The workflow in `.github/workflows/deploy.yml` will auto-deploy on every push to `main`
4. Your site will be live at `https://YOUR_USERNAME.github.io/finance-republic`

---

## Customisation

| File | What to change |
|------|---------------|
| `js/data.js` | Add/edit articles |
| `css/style.css` | Colors, fonts, layout |
| `index.html` | Tab names, desk filter labels |
| `about.html` | Your personal bio and source list |
| `js/app.js` → `callWSW()` | Change the AI system prompt for WSW panel |

---

## Tech Stack

- Vanilla HTML, CSS, JavaScript — zero dependencies, zero build step
- Google Fonts (Inter + JetBrains Mono)
- Anthropic Claude API (claude-sonnet-4-6) for Who Said What
- GitHub Pages for hosting

---

## Roadmap / Ideas

- [ ] Connect to real RSS feeds via a Vercel edge function
- [ ] Add Screener.in / Tijori alerts integration
- [ ] Add BSE/NSE filing webhooks via Tipsheet
- [ ] Dark/light mode toggle
- [ ] Export bookmarks as PDF

---

Built by Aman Singh | [LinkedIn](https://linkedin.com) | Portfolio project

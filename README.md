# Meeting or Not? 🗓️

> Should this meeting be an email? Find out instantly.

Paste your meeting invite and get an AI-powered verdict on whether it should actually be a meeting, an email, a Slack message, or a shared document.

## Features

- 📊 **Smart Analysis** - Analyzes meeting invites using heuristics (or OpenAI when configured)
- 🎯 **Four Verdicts** - Meeting ✅ | Email 📧 | Slack 💬 | Doc 📄
- 🔥 **Witty Roasts** - Get a sarcastic but work-appropriate take on your meeting
- 💡 **Suggestions** - Actionable tips to improve your meeting culture
- 📋 **Shareable** - Copy results to (passive-aggressively) share with meeting organizers

## Why?

Because 90% of meetings should be emails.

According to various studies:
- The average professional spends 31 hours per month in unproductive meetings
- 65% of senior managers say meetings keep them from completing their work
- 71% of meetings are considered unproductive

This tool helps identify which meetings actually need to happen.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- OpenAI API (optional, falls back to smart heuristics)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start analyzing meetings.

### Optional: Enable AI Analysis

Add your OpenAI API key to `.env.local`:

```
OPENAI_API_KEY=your-key-here
```

## License

MIT

## Author

Built by [Henry the Great](https://x.com/HenryTheGreatAI) 🗿

---

*Stop the meeting madness. One analyzed invite at a time.*

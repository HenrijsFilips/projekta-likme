# Projekta Likme — Prasību Inženierijas Spēle

> **Project Wager — Requirements Engineering Game**

A browser-based educational game that teaches software requirements engineering through the MoSCoW prioritisation method. Players take on the role of a requirements engineer working for a fictional client — **FinTech SIA** — and must decide how to prioritise and budget six real-world feature requests for a mobile banking application.

🌐 **Live demo:** [henrijsfilips.github.io/projekta-likme](https://henrijsfilips.github.io/projekta-likme/)

---

## What it does

Each round presents a software requirement from the client. The player must:

1. Assign a **MoSCoW priority** — Must Have / Should Have / Could Have / Won't Have
2. Set a **budget allocation** for that requirement using a slider
3. Confirm the decision and receive feedback

After all six rounds the game shows a final score, a star ranking (D–S), and a summary of how well the player managed the client's satisfaction and budget.

---

## Features

| Feature | Description |
|---|---|
| 🎮 6-round gameplay | Six client requirements, each with unique risk, complexity, and cost data |
| 📊 MoSCoW prioritisation | Four priority levels with different satisfaction impacts |
| 💰 Budget tracker | Visual progress bar and per-round spend history |
| 😊 Satisfaction meter | Animated ring showing client satisfaction in real time |
| 🏆 XP & leaderboard | Experience points and a rankings table |
| 🌍 Bilingual | Full Latvian and English interface via a built-in i18n system |
| 🎨 Themes | HUD and alternative visual themes |
| ⚡ Animations | Three animation levels — Full, Subtle, Off |
| 🎓 Tutorial | Built-in how-to-play screen |
| ⌨️ Keyboard shortcuts | `Enter` to confirm a decision; `Escape` to go back |

---

## Tech stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, `conic-gradient`, animations) |
| Logic | Vanilla JavaScript (ES2020+) |
| Fonts | Google Fonts — Space Grotesk, Inter, Fraunces, JetBrains Mono |
| Hosting | GitHub Pages |

No build tools, bundlers, or frameworks are required. The entire app runs directly in the browser from a single `index.html`.

---

## Project structure

```
projekta-likme/
├── index.html          # Main HTML — all screens and markup
├── assets/
│   ├── app.js          # Game logic, state management, UI interactions
│   ├── i18n.js         # Translations (Latvian + English) and requirement data
│   └── styles.css      # All styles, themes, and animations
└── uploads/
    └── prototips_electron/   # Early Electron desktop prototype (archived)
```

---

## Running locally

Because the app has no back-end or build step, you can open it directly:

### Option 1 — open the file directly

```
# Clone the repository
git clone https://github.com/HenrijsFilips/projekta-likme.git
cd projekta-likme

# Open in your default browser
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

> **Note:** Some browsers restrict local file loading of certain resources. If something looks broken, use Option 2.

### Option 2 — use a local server

If you have Python installed:

```bash
python -m http.server 8080
# then open http://localhost:8080 in your browser
```

Or with Node.js (`npx` is included with npm):

```bash
npx serve .
```

---

## How to play

1. Press **▶ Sākt jaunu spēli** (Start new game) on the start screen.
2. Read the client requirement on the right side of each round.
3. Pick a **MoSCoW** priority button.
4. Adjust the **budget slider** to allocate funds.
5. Click **Apstiprināt** (Confirm) to lock in your decision.
6. Review the feedback and proceed to the next round.
7. After round 6, see your final rank and score on the finish screen.

---

## Localisation

The game supports **Latvian** (`lv`, default) and **English** (`en`). Switch languages via the **Settings** screen or the language selector in the top navigation bar. Language preference is saved in `localStorage`.

---

## Licence

This is a student project. No licence has been explicitly applied.

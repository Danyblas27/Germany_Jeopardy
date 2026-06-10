# 🇩🇪 Das Deutschland-Quiz

A Jeopardy-style quiz game about Germany, built for English classrooms.  
Two teams compete across 5 categories: **Random Facts, Food & Drinks, Culture & Traditions, World Cup & Sports, and Brands & Inventions**.

---

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4**
- JavaScript (no TypeScript)

---

## Running Locally

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) **v18 or higher** — verify with `node -v`
- [npm](https://www.npmjs.com/) **v9 or higher** — verify with `npm -v`

---

### Steps

**1. Navigate into the project folder**

```bash
cd germany_jeopardy
```

**2. Install dependencies**

```bash
npm install
```

**3. Start the development server**

```bash
npm run dev
```

**4. Open in your browser**

```
http://localhost:5173
```

> For classroom use, connect the laptop to the TV and open the URL in full-screen mode (`F11`).

---

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local dev server with hot reload |
| `npm run build` | Build the app for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

### Production Build

To generate a static build ready to deploy or share:

```bash
npm run build
```

The output will be in the `dist/` folder. You can serve it with any static host  
(Netlify, Vercel, GitHub Pages) or locally with:

```bash
npm run preview
```

---

## Game Rules

| Rule | Detail |
|---|---|
| **Teams** | Exactly 2 teams — each picks a name at the start |
| **Turn** | The active team selects a category and point value |
| **Steal** | If the active team answers wrong, the other team gets one steal attempt |
| **Lifelines** | Each team has 2 lifelines per game: **📞 Call a Teammate** (visual) and **✂️ 50/50** (removes 2 wrong options) |
| **Language** | All answers must be spoken in English |
| **Manual adjust** | The teacher can add/subtract points manually via the +/− buttons on each team panel |

---

## Project Structure

```
germany_jeopardy/
├── src/
│   ├── App.jsx              # Main layout, game state, color palette
│   ├── components/
│   │   ├── ScoreBoard.jsx   # Team panels, scores, lifelines
│   │   └── QuestionModal.jsx # Question overlay, steal logic, answer reveal
│   └── data/
│       └── questions.js     # All 25 questions (5 categories × 5 point values)
├── index.html
├── vite.config.js
└── package.json
```

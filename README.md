# 🧠 AptiPrep

**AptiPrep** is an offline-friendly, notebook-themed placement and competitive-exam preparation web app built with **React + Vite**. It combines an **11-section question library** (76 chapters across aptitude, reasoning, CS, core engineering, interviews, and puzzles), **separate Practice and Mock Test question banks**, **company-level multi-step problems**, and a **JSON-backed profile system** with zero database setup.

---

## ✨ Features

### 1. Comprehensive 11-Section Library (76 Chapters)
Browse every subject from the Library home page or jump directly via the **header search bar**:
- **General Aptitude**: *Arithmetic Aptitude* (30+ sub-topics like Percentages, Profit & Loss, Time & Work, Trains, P&C, Probability), *Data Interpretation*, *Online Aptitude Test*, *Data Interpretation Test*
- **Verbal and Reasoning**: *Verbal Ability*, *Logical Reasoning*, *Verbal Reasoning*, *Non Verbal Reasoning*
- **Current Affairs & GK**: *Current Affairs*, *Basic General Knowledge*, *General Science*, *World & Sports GK*
- **Interview**: *Placement Papers* (TCS NQT, Infosys, Accenture, Wipro, Capgemini, Product OA patterns), *Group Discussion*, *HR Interview*, *Technical Interview*
- **Engineering**: *CSE, IT & Core CS*, *ECE & EEE*, *Mechanical*, *Civil*, *Chemical Engineering*
- **Programming**: *C Programming*, *C++ Programming*, *Java Programming*, *C# & .NET*, *Python & JavaScript*
- **Online Tests**: *Aptitude Test*, *Verbal Ability Test*, *Logical Reasoning Test*, *C Programming Test*, *Technical CS Mock*, *Full Placement Mock*
- **Technical MCQs**: *Networking*, *Database (DBMS & SQL)*, *Basic Electronics*, *Digital Electronics*, *OS & Data Structures*
- **Technical Short Answers**: *Software Testing*, *The C Language Basics*, *SQL & RDBMS Concepts*, *Networking Concepts*, *System Design & OOP*
- **Medical Science**: *Microbiology*, *Biochemistry*, *Biotechnology*, *Biochemical Engineering*
- **Puzzles**: *Sudoku & Grid Logic*, *Number Puzzles*, *Missing Letters Puzzles*, *Logical Puzzles*, *Clock Puzzles*

### 2. Separate Practice & Mock Test Banks
- **Practice Mode**: Designed for learning—mixes foundational drills with multi-step placement problems and shows instant feedback and step-by-step explanations after every answer.
- **Mock Test Mode**: Uses a **completely separate exam-grade bank** (`MQ` + `MG` generators) so mock tests never repeat Practice questions. Includes:
  - Configurable length (`20 / 30 / 40 / 50` questions) and optional timer (`1 min/question`)
  - **Question grid navigator** to jump between questions
  - **Flag for review** & unanswered-question submission guard
  - Post-test **topic & difficulty breakdown**, score ring, and **All / Wrong / Correct** review filters
- **Fresh Question Tracking**: Tracks recently seen prompts per profile so consecutive runs stay fresh.

### 3. JSON Profile System (Zero Database)
- Create, switch, rename, and delete multiple study profiles (e.g., *Campus Prep*, *TCS NQT*, *Product OA*) from the header profile switcher.
- **Local JSON Auto-Sync (`npm run dev`)**: A lightweight Vite middleware automatically reads and saves all profiles and progress to `data/profiles.json` on disk.
- **Portable `.json` Backup & Restore**: Export individual profiles or all profiles to `.json` files and import them anytime (works in both dev mode and static production builds alongside `localStorage`).
- **Progress Dashboard**: Tracks total answered, **Practice vs Mock accuracy**, weakest topics, topic-by-topic progress bars, and a mock score history chart.

### 4. Notebook UI & Search
- Playful lined-paper notebook aesthetic with **Light** and **Dark** themes.
- Live header **Search Bar** matching sections, sub-topics, keywords (`tcs`, `sql`, `trains`, `sudoku`, `electronics`, etc.), and individual chapters.

---

## 🚀 Run Locally

**Prerequisites:** Node.js (v18+ recommended)

```bash
npm install
npm run dev      # starts local dev server at http://localhost:5173
npm run build    # outputs production bundle to dist/
npm run preview  # previews the production build locally
```

---

## 📁 Project Structure

```text
aptiprep/
├── data/
│   └── profiles.json          # Auto-created local JSON profile & progress store (dev mode)
├── src/
│   ├── data/
│   │   ├── bank.js            # Core 76-topic registry + pool(), mixed(), subsetPool()
│   │   ├── generators.js      # Procedural generators: G (Practice) & MG (Mock-only)
│   │   ├── helpers.js         # Randomization, fractions, ratio & option builders
│   │   ├── library.js         # 11-section Library hierarchy & searchLibrary()
│   │   ├── mockQuestions.js   # Dedicated Mock-only curated exam questions (MQ)
│   │   ├── newTopics.js       # Expanded Engineering, Interview, GK, Medical & Puzzle topics
│   │   └── practiceExtra.js   # Extra multi-step Practice questions (PE)
│   ├── utils/
│   │   └── profiles.js        # Profile normalization, localStorage, /api/profiles & JSON export/import
│   ├── App.jsx                # App shell, search bar, navigation & profile state
│   ├── Library.jsx            # Library home cards, search results & section drilldowns
│   ├── ProfileModal.jsx       # Native <dialog> profile manager & JSON backup UI
│   ├── Progress.jsx           # Profile analytics, Practice vs Mock stats & history chart
│   ├── Quiz.jsx               # Practice & Mock runner, question grid, review & code/table formatting
│   ├── main.jsx               # React entry point with ErrorBoundary
│   └── styles.css             # Notebook theme, light/dark tokens, animations & responsive layout
├── index.html
├── package.json
└── vite.config.js             # Vite config + /api/profiles JSON middleware
```

---

## 🌐 Deploy (Static Hosting)

You can deploy the static `dist/` build for free on **Vercel**, **Netlify**, or **GitHub Pages**:
- **Build command:** `npm run build`
- **Publish directory:** `dist`

In static deployments without the Vite dev server, profiles automatically persist in browser `localStorage` and can be backed up/moved anytime via **Export `.json`** / **Import `.json`**.

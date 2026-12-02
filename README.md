# TSPSC / TGPSC Group 1 Prep (English Medium) — iPhone PWA + Unsigned `.ipa`

A complete TSPSC / TGPSC Group 1 preparation app engineered for **iPhone Safari PWA** (zero 7-day sideload expiration) AND **Capacitor iOS `.ipa`** (compiled via GitHub Actions `macos-latest` for Sideloadly / AltStore / TrollStore), featuring an **automated daily 6:00 AM IST Current Affairs & Official Feed pipeline**.

---

## Included Syllabus & Books

### 1. National Subjects (UPSC Standards)
- **Modern History**: *A Brief History of Modern India* by Rajiv Ahir (Spectrum)
- **Ancient, Medieval & Art/Culture**: *Tamil Nadu Class 11 History* + *Class 11 Fine Arts NCERT*
- **Geography**: *NCERT Class 11 & 12 Geography (all 4 books)* + *Oxford Student Atlas* drills
- **Polity & Governance**: *Indian Polity* by M. Laxmikanth
- **Indian Society**: *Class 11 & 12 Sociology NCERTs* (*Indian Society* & *Social Change and Development*)
- **Indian Economy**: *Indian Economy* by Vivek Singh + *Union Budget & Economic Survey*
- **Environment**: *Environment* by Shankar IAS Academy (selective chapters)
- **Science & Tech**: *Science & Technology* by Ravi P. Agrahari + *The Hindu S&T*
- **Data Interpretation**: *Quantitative Aptitude* by R.S. Aggarwal (interactive SVG Pie Charts, Bar Graphs, Line Graphs & Tables)

### 2. Telangana-Specific Subjects (English Medium)
- **Telangana History & Culture**: *Telugu Akademi (English Ed.)* + *V. Prakash* Mains bullet templates
- **Telangana Geography**: *Telugu Akademi (English Ed.)*
- **Telangana Economy & Policies**: *Telugu Akademi (English Ed.)* + *Telangana Socio-Economic Outlook (Planning Dept)*
- **Telangana Movement (Paper VI)**: *Telugu Akademi (English Ed.)* + *V. Prakash* structured answers

### 3. Daily Current Affairs, Monthly Compilations & Exam Tools
- **Auto-Updated Every Morning (6:00 AM IST)**: *The Hindu* (National, Telangana, Hyderabad, Editorial, Economy, Sci-Tech, Environment), *The Indian Express* (Explained, Editorials, Economy), *Telangana Today* (State & Hyderabad), and *PIB India*.
- **Monthly Compilations Rollup**: Automatic monthly synthesis structured for *Vision IAS Monthly (National)* & *Shine India (Telangana)*.
- **Full Preparation Suite**:
  - **Mock Test Studio**: Prelims mixed/subject mocks, Daily CA quizzes, Mistake Retest, configurable scoring (`TSPSC +1 / 0` or `UPSC +2 / -0.66`), live per-question timing, and Question Palette.
  - **Interactive R.S. Aggarwal DI Lab**: Visual Pie/Bar/Line/Table drills with shortcut formulas.
  - **Mains & Essay Simulator (Papers I–VI)**: Timed outline drafting + 5-dimension TSPSC self-evaluation rubric.
  - **Score Analyser**: Score progression chart, subject accuracy matrix, 60s speed-vs-accuracy quadrant, and automated study prescriptions.
  - **Offline PDF & Notes Vault**: Store your own PDFs/photos/notes locally in IndexedDB.

---

## Setup for Daily Auto-Updates + `.ipa` Build

1. Create a new GitHub repository and push the `tspsc-group1-app/` folder as its root:
   ```bash
   git init
   git add .
   git commit -m "Initial TSPSC Group 1 Prep app"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
   git push -u origin main
   ```
2. **Enable GitHub Pages** (`Settings -> Pages -> Source: GitHub Actions`).
   - Your iPhone PWA goes live at `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/`.
   - Open on iPhone Safari -> **Share -> Add to Home Screen** for an instant native-feeling app that never expires.
3. **Optional AI Summaries & AI Daily MCQs**:
   - Add `GEMINI_API_KEY` under `Settings -> Secrets and variables -> Actions -> Secrets`.
   - Without it, the daily updater still runs every morning at **6:00 AM IST** using deterministic syllabus classification + live news MCQs.
4. **Download Unsigned `.ipa` + Enable Over-The-Air Daily Updates inside `.ipa`**:
   - Set Repository Variable `FEED_BASE_URL` = `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/data` under `Settings -> Secrets and variables -> Actions -> Variables` (or configure it inside the app under **Vault -> Live Daily Feed Base URL**).
   - Run **Actions -> Build Unsigned iOS .ipa -> Run workflow**.
   - Download `TSPSC-Group1-Prep-unsigned.ipa` from the workflow Artifacts and install on iPhone using **Sideloadly**, **AltStore**, or **TrollStore**.

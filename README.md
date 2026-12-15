# Eternita

Eternita (Alaala) is a privacy-controlled personal AI diary. The owner can write diary entries, create privacy policies, and choose what information trusted people may access. The backend verifies Firebase identities, applies Prolog-based access rules, and sends only authorized diary context to Gemini.

## Team Members

1. ARIANNE EVASCO
2. LEA MARIE GOZARIN
3. LYZA GWEN GUATNO
4. LOVELY MONTAÑO

<<<<<<< HEAD
## Project Links

- **Test Plan:** _(paste link here)_
- **Prototype (Figma):** _(paste link here)_

## Quick Start (run everything with one command)

Requirements: Node.js 22+, a Firebase project (Authentication + Firestore), a Firebase service-account key, and a Gemini API key.

1. Copy `eternita-backend/.env.example` to `eternita-backend/.env` and `eternita-frontend/.env.example` to `eternita-frontend/.env`, then fill them in.
2. Put the Firebase Admin key at `eternita-backend/firebase/serviceAccountKey.json`.
3. From the repository root:

```bash
npm run install:all   # first time only
npm run dev           # starts backend (port 3000) and frontend (port 8081) together
```

On Windows you can also double-click `START.bat`. To deploy on Render, see [`docs/DEPLOY.md`](docs/DEPLOY.md).

=======
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247
## Repository Structure

```text
Eternita/
<<<<<<< HEAD
├── README.md
├── package.json                  # root scripts: npm run install:all / npm run dev
├── START.bat                     # Windows: double-click to run everything
├── render.yaml                   # Render deployment (backend + frontend)
│
├── eternita-backend/             # NestJS API
│   ├── src/
│   │   ├── main.ts, app.module.ts
│   │   ├── auth/  account/  people/        # identity, profiles, invitations
│   │   ├── diary/  pipeline/  storage/     # diary entries, text pipeline, hash chain
│   │   ├── policy/                         # lexer, parser, compiler, Prolog evaluator
│   │   ├── legacy/                         # letters, final wishes, death verification
│   │   ├── ai/                             # Gemini, access-filtered context, citations
│   │   ├── domain/                         # core classes from the class diagram
│   │   ├── config/  common/  health/       # Firebase setup, filters/pipes, health check
│   ├── prolog/                   # access_rules.pl (Prolog access rules)
│   ├── scripts/                  # dev helpers (get-token, verify-gemini, prolog-smoke)
│   └── test/                     # mirrors src/: ai, config, diary, domain, legacy,
│                                 # people, pipeline, policy, storage, support
│
├── eternita-frontend/            # Expo / React Native app (web + mobile)
│   ├── assets/
│   └── src/
│       ├── app/                  # Expo Router routes only (one thin file per URL)
│       ├── screens/              # auth/, owner/, asker/, shared/
│       ├── components/           # reusable UI pieces
│       ├── features/             # backend calls grouped by feature (api.ts each)
│       └── lib/                  # api-client.ts, firebase/ setup
│
└── docs/                         # all documentation
    ├── uml/                      # use case, sequence, and class diagrams
    ├── policy-grammar.md / .ebnf # policy language grammar (the .ebnf is read by tests)
    ├── ai-design-note.md, ai-use-log.md
    ├── extra-features.md, design-report-outline.md
    └── DEPLOY.md
=======
├── .gitignore
├── README.md
├── docs/
│   ├── ai-design-note.md
│   └── ai-use-log.md
├── eternita-backend/
│   ├── docs/
│   │   └── grammar/
│   │       └── policy-grammar.md
│   ├── prolog/
│   │   └── access-rules.pl
│   ├── scripts/
│   ├── src/
│   │   ├── account/
│   │   ├── ai/
│   │   ├── auth/
│   │   ├── common/
│   │   ├── config/
│   │   ├── diary/
│   │   ├── health/
│   │   ├── legacy/
│   │   ├── people/
│   │   └── policy/
│   ├── test/
│   ├── package.json
│   └── tsconfig.json
├── eternita-frontend/
│   ├── assets/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   │   ├── account/
│   │   │   ├── diary/
│   │   │   └── people/
│   │   └── screens/
│   │       ├── asker/
│   │       └── owner/
│   ├── app.json
│   ├── package.json
│   └── tsconfig.json
└── Test_Plan/
    ├── Access_Test_Cases.md
    ├── AI_Use_Logs.md
    ├── Resources_And_References.md
    ├── Test_Data.json
    ├── Test_Execution_Log.md
    └── Test_Plan.md
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247
```

| Folder | Purpose |
| --- | --- |
<<<<<<< HEAD
| `eternita-backend/` | NestJS API, Prolog access rules, and backend tests |
| `eternita-frontend/` | Expo and React Native app for web and mobile |
| `docs/` | Diagrams, AI notes, grammar, and the deployment guide |
=======
| `docs/` | Shared AI design and usage notes |
| `eternita-backend/` | NestJS API, Prolog access rules, and backend tests |
| `eternita-frontend/` | Expo and React Native app for web and mobile |
| `Test_Plan/` | Test cases, test data, execution logs, and references |
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247

## Branching Convention

Use short-lived branches for work. Merge completed work into `main` through a pull request.

| Branch                        | Purpose                                   |
| ----------------------------- | ----------------------------------------- |
| `main`                        | Stable, integrated version of the project |
| `develop`                     | Integration branch for completed features |
| `feature/<short-description>` | New feature work                          |
| `fix/<short-description>`     | Bug fixes                                 |
| `docs/<short-description>`    | Documentation changes                     |
| `test/<short-description>`    | Test improvements                         |

Examples:

```text
feature/policy-compiler
feature/prolog-access-evaluator
fix/hash-chain-integrity
docs/add-uml-diagrams
test/add-policy-compiler-tests
```

Do not commit directly to `main`. Create a branch, commit your work, push it, and open a pull request for review.

## Commit Message Convention

Use this format:

```text
<type>: <short description>
```

| Type       | Use it for                                   |
| ---------- | -------------------------------------------- |
| `feat`     | A new feature                                |
| `fix`      | A bug fix                                    |
| `docs`     | Documentation changes                        |
| `test`     | Adding or improving tests                    |
| `refactor` | Code restructuring without changing behavior |
| `chore`    | Maintenance, dependencies, or configuration  |

Examples:

```text
feat: add policy compiler
feat: add Prolog access evaluator
fix: validate diary entry dates
docs: add repository workflow
test: add policy compiler tests
chore: update backend dependencies
```

## Backend Development

The backend is built with Node.js, TypeScript, NestJS, Firebase Admin SDK, Firestore, SWI-Prolog, and Gemini.

### Requirements

- Node.js 22 or newer
- npm
- SWI-Prolog
- Firebase project with Authentication and Firestore enabled
- Firebase service-account key
- Gemini API key

### Backend setup

From the repository root:

```bash
cd eternita-backend
npm install
```

Copy `eternita-backend/.env.example` to `eternita-backend/.env`. Download a Firebase Admin service-account JSON for your project and place it at `eternita-backend/firebase/serviceAccountKey.json`, or set `FIREBASE_KEY_PATH` to its location. Never commit `.env` or the service-account key.

The backend and frontend must use the same Firebase project. Enable Email/Password authentication and create a Firestore database in Firebase Console.

### Run the backend

```bash
npm run start:dev
```

The backend listens on port 3000 by default (or `PORT` if set):

```text
http://localhost:3000
```

### Run tests

```bash
npm run build
npm test -- --runInBand
```

## Security Rules

- The mobile app must not access Firestore directly.
- All Firestore access must go through the backend.
- The backend verifies Firebase ID tokens before processing requests.
- The policy compiler turns owner privacy policies into Prolog facts.
- Prolog decides whether a viewer is allowed to access a topic.
- Access is denied by default.
- A matching denial overrides an allow rule.
- Diary entries with any denied topic must not be sent to Gemini.

<<<<<<< HEAD
=======
## Project Documentation

Shared project notes are stored in `docs/`:

- `docs/ai-design-note.md` — AI design and usage note
- `docs/ai-use-log.md` — AI usage log

Test planning files are stored in `Test_Plan/`:

- `Test_Plan/Test_Plan.md` — Test plan
- `Test_Plan/Access_Test_Cases.md` — Access-control test cases
- `Test_Plan/Test_Data.json` — Test data
- `Test_Plan/Test_Execution_Log.md` — Test execution log
- `Test_Plan/Resources_And_References.md` — Test resources and references
- `Test_Plan/AI_Use_Logs.md` — AI use logs

>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247
## Frontend Development

The frontend is a React Native app built with Expo and TypeScript. It runs on Android, iOS, and the web. Expo Router uses files in `eternita-frontend/src/app/` for navigation.

### What the frontend does

<<<<<<< HEAD
The frontend displays screens and collects user input; every data call goes through the backend with a Firebase ID token.

1. Start at the welcome screen, then register as an **Owner**, or as an **Asker** (recipient) using an invite code from an owner.
2. Verify the email address (a Firebase verification email is sent), then sign in. Password reset is supported.
3. Owners land on the owner home (diary, constellation, mood calendar, bucket list, legacy mode, policy editor) and can open the AI assistant and profile settings.
4. Askers land on the asker home, where they ask questions about the owner's diary and view only what the owner's policy allows.

Registration creates a Firebase Authentication account and the Firestore profile through the authenticated backend. Firestore is never accessed directly by the app.
=======
The frontend displays screens and collects user input. The current app follows the opening Eternita prototype flow:

1. Start at the welcome screen and select **Get Started**.
2. Enter a username, email, and password in the registration screen.
3. Confirm the email using the demo inbox preview. No email is sent.
4. Continue to the placeholder sign-in screen and enter any username and password.
5. Use the face-scan preview, then choose the Owner or Asker home area.
6. The Owner and Asker pages are empty placeholders with navigation between them.

Registration creates a Firebase Authentication account, then creates the owner's Firestore profile through the authenticated backend. Sign-in validates the Firebase user and backend profile. Diary entries are saved and loaded through the backend using Firebase ID tokens; Firestore is not accessed directly by the app.
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247

### Frontend environment

Copy `eternita-frontend/.env.example` to `eternita-frontend/.env` and fill in the Firebase Web App configuration from the same Firebase project as the backend service-account key. Set `EXPO_PUBLIC_API_BASE_URL` to the backend address reachable from the frontend: use `http://localhost:3000` for web/iOS simulator, `http://10.0.2.2:3000` for the Android emulator, or your computer's LAN IP for a physical device. Restart Expo after changing `.env`.

### Start the frontend

From the repository root:

```bash
cd eternita-frontend
npm install
npm start
```

In the Expo terminal, press `w` to open the web app, or scan the QR code with Expo Go to open it on a mobile device. You can also run the web version directly with:

```bash
npm run web
```

### Frontend structure

| Path | Purpose |
| --- | --- |
<<<<<<< HEAD
| `eternita-frontend/src/app/` | Expo Router routes only; each file maps to one URL |
| `eternita-frontend/src/screens/auth/` | Welcome, register, verify email, sign in, reset password, face preview |
| `eternita-frontend/src/screens/owner/` | Owner home, bucket list, legacy mode, second-user preview |
| `eternita-frontend/src/screens/asker/` | Asker home and asker bucket list |
| `eternita-frontend/src/screens/shared/` | Screens used by both roles (assistant, profile) |
| `eternita-frontend/src/components/` | Shared buttons, frame, intro, and page-flip components |
| `eternita-frontend/src/features/` | Backend API functions grouped by feature (`account`, `ai`, `diary`, `legacy`, `people`, `policy`, `bucket-list`, `speech`) |
| `eternita-frontend/src/lib/` | Shared backend request client and Firebase setup |

When adding a screen, put its layout in `src/screens/<area>/` and connect it with a one-line route in `src/app/` (`export { default } from "../screens/<area>/<Name>Screen";`). Firebase Web configuration is public client configuration; never put Firebase Admin service-account credentials, passwords, or ID tokens in frontend source code.
=======
| `eternita-frontend/src/app/` | Expo Router routes and app navigation |
| `eternita-frontend/src/screens/` | Welcome, registration, demo verification, sign-in, face preview, and home layouts |
| `eternita-frontend/src/components/` | Shared buttons and frame layout |
| `eternita-frontend/src/features/` | Frontend API functions grouped by feature |
| `eternita-frontend/src/api/` | Shared backend request client |

When adding a screen, put its layout in `src/screens/` and connect it through `src/app/`. Firebase Web configuration is public client configuration; never put Firebase Admin service-account credentials, passwords, or ID tokens in frontend source code.
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247

## Important Files

Do not commit or share these files:

```text
.env
firebase/serviceAccountKey.json
*.pem
ID tokens
API keys
```

## Documentation

<<<<<<< HEAD
Everything lives in [`docs/`](docs/): UML diagrams in `docs/uml/`, the AI design note and usage log, the policy grammar, extra-feature approvals, the design report outline, and the deployment guide.
=======
Project documentation is stored in the `docs/` folder:

- `docs/uml/` — Use case, sequence, and class diagrams
- `docs/requirements/` — Finalized project requirements
- `docs/architecture/` — System and backend architecture

Project reports are stored in the `reports/` folder:

- `reports/progress-reports/`
- `reports/testing-reports/`
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247

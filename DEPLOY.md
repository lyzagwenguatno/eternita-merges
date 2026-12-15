# Deploy to Render

1. Push this folder to GitHub as the repo root (`render.yaml` must be at the top).
2. Render dashboard -> New -> Blueprint -> pick the repo. It creates `eternita-backend` and `eternita-frontend`.
3. Backend service -> Environment:
   - Secret Files -> add `serviceAccountKey.json` (paste the Firebase Admin key JSON).
   - `GEMINI_API_KEY` = your key.
   - `CORS_ALLOWED_ORIGINS` = the frontend URL (no trailing slash).
4. Frontend service -> Environment: fill `EXPO_PUBLIC_FIREBASE_API_KEY`, `..._MESSAGING_SENDER_ID`, `..._APP_ID` (Firebase Console -> Project settings -> Web app) and `EXPO_PUBLIC_API_BASE_URL` = the backend URL.
5. Redeploy the frontend after changing any `EXPO_PUBLIC_*` value (they are baked in at build time).

Never commit `.env` files or `serviceAccountKey.json` (already in `.gitignore`).

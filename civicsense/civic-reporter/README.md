# civic-reporter — environment setup

This project uses Expo and reads configuration from environment variables prefixed with `EXPO_PUBLIC_`.

Quick setup

1. Copy the example env file to a local file that is ignored by git:

   - Copy `.env.example` to `.env.local` and fill in the real values.

2. Install dependencies:

   npm install

3. Run the app (Expo):

   cd /d "C:\Users\yashk\OneDrive\Desktop\civicsense(2)\civicsense\civic-reporter"
   npm run start

4. Check API health (optional):

   curl http://localhost:3000/api/health

5. Report an issue (example):

   curl -X POST http://localhost:3000/api/reports -H "Content-Type: application/json" -d "{\"description\":\"Pothole on Main St, large and dangerous\",\"location\":{\"lat\":40.1,\"lng\":-74.1,\"address\":\"Main St\"},\"reporter\":{\"name\":\"Me\"}}"
   curl http://localhost:3000/api/reports
   curl http://localhost:3000/api/reports/1001

Notes

- Public keys (prefixed with `EXPO_PUBLIC_`) are intended to be safe for client builds, but keep secrets like tokens private.
- `.env.local` is ignored via `.gitignore`. Commit only `.env.example` to document required variables.

Environment variables detected in code

- EXPO_PUBLIC_HF_TOKEN (Hugging Face token used in `lib/ai.ts`)
- EXPO_PUBLIC_HF_MODEL (optional, default set in code)
- EXPO_PUBLIC_ADMIN_API_BASE (backend base URL)
- EXPO_PUBLIC_GOOGLE_MAPS_API_KEY (maps in `lib/google.ts`)
- EXPO_PUBLIC_FIREBASE_* (firebase config in `lib/firebase.ts`)

# Student Registration App

A mobile application for managing student registrations at a tutoring academy, built with React Native (Expo) and Node.js.

## Project Overview

This is a POC for a tutoring academy student registration system. It supports two roles:

- **Admin** — view and manage students, teachers, programs, time slots, and approve/reject registrations
- **Parent** — register one or more children into tutoring programs with fixed time slots

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile App | React Native (Expo) |
| State Management | React Query |
| Backend API | Node.js (Express) |
| Database | PostgreSQL (Supabase) |
| Authentication | Supabase Auth |
| Build & Deploy | EAS Build → App Store / Google Play |
| API Hosting | Render |

## Project Structure

```
student-registration-coop/
├── .github/
│   └── workflows/
│       └── server-tests.yml
├── .gitignore
├── README.md
├── package-lock.json
├── client/
│   ├── .env.example
│   ├── .gitignore
│   ├── app.json
│   ├── babel.config.js
│   ├── index.js
│   ├── package-lock.json
│   ├── package.json
│   └── src/
│       ├── App.js
│       ├── api/client.js
│       ├── auth/
│       │   ├── AuthProvider.js
│       │   └── RequireAuth.js
│       ├── assets/
│       │   ├── adaptive-icon.png
│       │   ├── favicon.png
│       │   ├── icon.png
│       │   └── splash-icon.png
│       ├── components/
│       │   ├── FloatingInput.js
│       │   └── StateViews.js
│       ├── lib/supabase.js
│       ├── navigation/AppNavigator.js
│       ├── screens/
│       │   ├── auth/
│       │   │   ├── login_page.js
│       │   │   └── signup_page.js
│       │   ├── parent/registration_form.js
│       │   ├── courses_page.js
│       │   ├── dashboard_page.js
│       │   ├── landing_page.js
│       │   ├── registrations_page.js
│       │   ├── settings_page.js
│       │   ├── student_page.js
│       │   └── teachers_page.js
│       ├── styles/listStyles.js
│       └── utils/validators.js
├── database/
│   ├── schema.sql
│   └── seed.sql
├── docs/
│   └── architecture.md
└── server/
    ├── .env.example
    ├── package-lock.json
    ├── package.json
    ├── vitest.config.js
    ├── db/
    │   └── migrations/
    │       └── 001_register_with_capacity.sql
    ├── src/
    │   ├── config/supabase.js
    │   ├── controllers/
    │   │   ├── adminController.js
    │   │   ├── authController.js
    │   │   ├── locationController.js
    │   │   ├── programController.js
    │   │   ├── registrationController.js
    │   │   ├── studentController.js
    │   │   └── timeSlotController.js
    │   ├── middleware/
    │   │   ├── auth.js
    │   │   ├── roleGuard.js
    │   │   └── validateUuidParam.js
    │   ├── routes/
    │   │   ├── admin.js
    │   │   ├── auth.js
    │   │   ├── locations.js
    │   │   ├── programs.js
    │   │   ├── registrations.js
    │   │   ├── students.js
    │   │   └── timeSlots.js
    │   ├── utils/
    │   │   ├── asyncHandler.js
    │   │   └── validation.js
    │   └── index.js
    └── tests/
        ├── admin.test.js
        ├── auth.test.js
        ├── helpers.js
        ├── locations.test.js
        ├── programs.test.js
        ├── registrationMismatch.test.js
        ├── registrations.test.js
        ├── reviewTransitions.test.js
        ├── setup.js
        └── timeSlots.test.js
```

## Prerequisites

- **Node.js** (LTS): [nodejs.org](https://nodejs.org/)
- **Expo Go** app on your device — [iOS](https://apps.apple.com/us/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)
- **Supabase** account for database and auth

## Setup

### 1. Clone the repository, setup the env variables
```bash
git clone https://github.com/sc4k-gh/student-registration-coop.git
cd student-registration-coop
cp client/.env.example client/.env
cp server/.env.example server/.env
```

### 2. Backend (server)
```bash
cd server
npm install
npm start
```

### 3. Frontend (client)
```bash
cd client
npm install
npx expo start
```

### Database setup

Run these SQL files in order on a freshly initialized database:

1. `database/schema.sql`
2. `server/db/migrations/001_register_with_capacity.sql`
3. `database/seed.sql`

### Server tests

```bash
cd server
npm test
```

## Running the App

- **Physical device**: Scan the QR code with Expo Go (Android) or Camera app (iOS)
- **Emulator**: Press `a` (Android) or `i` (iOS) in the terminal

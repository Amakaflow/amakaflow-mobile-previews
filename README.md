# amakaflow-mobile-previews

Hi-fi design previews for AmakaFlow's 9 in-app mobile surfaces, from Claude Design (Card Stack direction, AMA-1595).

**This is not production code.** These previews are a cheap, browser-based way to review the mobile design before porting each screen to SwiftUI (iOS) and Jetpack Compose (Android). Seed data only, no backend, no auth.

## Surfaces

Home · Workouts · Workout Detail · Workout Player · Workout Completion (RPE) · Onboarding · Pairing · History · Settings

Marketing surfaces (Paywall, Landing) live in [`amakaflow-landing-next`](https://github.com/Amakaflow/amakaflow-landing-next).
Production iOS app: [`amakaflow-ios-app`](https://github.com/Amakaflow/amakaflow-ios-app).
Production Android app: [`amakaflow-android-app`](https://github.com/Amakaflow/amakaflow-android-app).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000/ for an index of all previews.

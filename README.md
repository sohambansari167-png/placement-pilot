# PlacementPilot

A campus-focused career readiness workspace for engineering students. This is the UI foundation: the landing page and dashboard are functional, with clearly labeled sample data and navigation placeholders for planned modules.

## Project structure

```text
src/
  components/   Reusable dashboard, navigation, and presentation components
  data/         Configurable career role definitions and demo-only data
  layouts/      Shared application shell
  pages/        Landing, dashboard, and planned-module screens
  types/        Shared TypeScript models
  utils/        Route parsing and navigation metadata
  styles/       Tailwind entry point and global styles
```

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Current scope

- Responsive marketing landing page and student dashboard
- Responsive sidebar, mobile navigation, and hash-based navigation for planned modules
- Configurable career role definitions with role-specific skills and assessment settings
- Sample progress charts and metrics, explicitly labeled as demo data
- Tailwind CSS, TypeScript strict checking, Lucide icons, and Recharts

Authentication, Firestore persistence, assessments/scoring, real learning plans, and Gemini-backed recommendations or interviews are not implemented yet. No AI result is represented as live functionality. Gemini credentials must be kept server-side when that integration is added.

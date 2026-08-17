# Next.js Layouts and Shared UI Demonstration

This project demonstrates the core concepts of the Next.js App Router, specifically focusing on **Root Layouts**, **Nested Layouts**, and **state persistence across navigation**. 

## Features
- **Global App Shell:** A `RootLayout` (`app/layout.tsx`) that owns the HTML document structure and provides a global Header and Footer.
- **Section-Scoped UI:** A `DashboardLayout` (`app/dashboard/layout.tsx`) that adds a Sidebar specifically for dashboard routes, without affecting the marketing pages (like `/` or `/about`).
- **State Persistence:** The dashboard sidebar contains a toggleable "collapsed" state. Navigating between `/dashboard` and `/dashboard/settings` preserves this state seamlessly because Next.js layout components do not unmount during client-side navigation.

## Key Takeaways
1. **The `children` prop:** Next.js uses this prop to inject the active page (or nested layout) into the parent layout.
2. **HTML/Body Ownership:** Only the Root Layout is allowed to render `<html>` and `<body>` tags. Nested layouts should render standard wrapper elements like `<div>` or `<section>`.
3. **Data Sharing:** Layouts cannot pass props directly to `children`. Data should be shared via deduplicated `fetch` calls, React Context, or URL parameters.

## Getting Started

First, install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
Navigate to the `/dashboard` route to test the stateful Sidebar persistence.

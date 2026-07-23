// ?? NEXT.JS: This file is the page rendered at route "/" (localhost:3000).
// Next.js knows this is a page because:
//   1. It lives inside the app/ folder
//   2. The file is named page.tsx
// If you created app/about/page.tsx it would serve localhost:3000/about

// ?? REACT: This is a React Component - a plain JavaScript function
// that returns JSX (the HTML-like syntax below).
// Component names MUST start with a capital letter.
export default function Home() {
  return (
    <main>
      <h1>Hello, React & Next.js!</h1>
      <p>I am the Home page, living at route: /</p>
    </main>
  );
}

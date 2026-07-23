import type { Metadata } from "next";
import "./globals.css";

// 🔴 NEXT.JS: 'metadata' is a Next.js feature.
// Next.js automatically injects these as <title> and <meta> tags in <head>.
// You never need to write <head> manually in Next.js.
export const metadata: Metadata = {
  title: "Learn React & Next.js",
  description: "My learning app",
};

// 🔴 NEXT.JS + 🟢 REACT
// This is the Root Layout - Next.js REQUIRES this file in the app/ folder.
// It is the shell that wraps EVERY page - equivalent to App.vue in Vue.
//
// 🟢 REACT: 'children' is a React concept, equivalent to <slot> in Vue.
// The current active page gets injected where {children} appears.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

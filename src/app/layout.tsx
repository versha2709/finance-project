import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinAdmin Pro — Financial Dashboard",
  description: "Bloomberg-style financial admin dashboard with dark/light theme",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `try{var t=localStorage.getItem('fin-theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){}`
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

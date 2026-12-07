import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `${profile.name.replace(/\s/g, "")} | 링크나무`,
  description: profile.bio,
};

// 페이지가 그려지기 전에 저장된 테마를 적용해 깜빡임을 막습니다.
const themeScript = `
try {
  var t = localStorage.getItem('theme');
  if (t === 'dark' || (!t && matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-[#f5ebe1] font-sans text-stone-800 antialiased dark:bg-[#191412] dark:text-stone-100">
        {children}
      </body>
    </html>
  );
}

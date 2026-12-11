import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ITSC Solutions · Team Webapp",
  description: "Khung khởi đầu Next.js + Tailwind + shadcn/ui + Supabase cho đội thi ITSC Solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}

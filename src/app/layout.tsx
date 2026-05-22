import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/language";
import NavBar from "@/components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "เรียน Rust ตั้งแต่ศูนย์",
  description: "คอร์สเรียน Rust สำหรับเด็กมัธยม — สนุก เข้าใจง่าย ใช้ได้จริง",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          {/* Nav */}
          <NavBar />

          {/* Content */}
          <main className="flex-1">{children}</main>

          {/* Footer */}
          <footer className="border-t border-gray-800 py-6 text-center text-xs text-gray-600">
            เรียน Rust ตั้งแต่ศูนย์ — สำหรับเด็กมัธยม
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}

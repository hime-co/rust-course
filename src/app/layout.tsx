import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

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
        {/* Nav */}
        <nav className="sticky top-0 z-50 border-b border-gray-800 bg-[#0c0a14]/90 backdrop-blur-sm">
          <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold hover:text-orange-400 transition-colors"
            >
              <span className="text-2xl" role="img" aria-label="crab">
                🦀
              </span>
              <span>Rust Course</span>
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link
                href="/"
                className="text-gray-400 hover:text-gray-100 transition-colors"
              >
                หน้าหลัก
              </Link>
              <Link
                href="/analytics"
                className="text-gray-400 hover:text-gray-100 transition-colors"
              >
                สถิติ
              </Link>
            </div>
          </div>
        </nav>

        {/* Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="border-t border-gray-800 py-6 text-center text-xs text-gray-600">
          เรียน Rust ตั้งแต่ศูนย์ — สำหรับเด็กมัธยม
        </footer>
      </body>
    </html>
  );
}

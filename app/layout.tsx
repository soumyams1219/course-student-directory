
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Course Student Directory",
  description: "A directory of course students",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="w-full border-b bg-white px-6 py-4 shadow-sm">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-xl font-bold text-gray-800">
              Course Student Directory
            </h1>
            <p className="text-sm text-gray-500">
              Training Coordinator Dashboard
            </p>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}

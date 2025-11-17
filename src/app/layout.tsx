import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kirubel Tewodros - Full Stack Developer Portfolio",
  description: "Personal portfolio of Kirubel Tewodros showcasing full-stack development projects, skills, and experience. Built with Next.js, TypeScript, and Tailwind CSS.",
  keywords: ["Kirubel Tewodros", "Full Stack Developer", "Portfolio", "Next.js", "TypeScript", "React", "Web Development"],
  authors: [{ name: "Kirubel Tewodros" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Kirubel Tewodros - Full Stack Developer Portfolio",
    description: "Personal portfolio showcasing full-stack development projects and skills",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kirubel Tewodros - Full Stack Developer Portfolio",
    description: "Personal portfolio showcasing full-stack development projects and skills",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

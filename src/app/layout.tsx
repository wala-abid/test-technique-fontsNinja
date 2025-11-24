import { ThemeProvider } from "@/contexts/ThemeContext";
import Header from "@/layout/Header";
import { THEME_COOKIE } from "@/lib/cookies";
import { Theme } from "@/lib/theme";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Fonts Ninja",
  description: "Font discovery and marketplace platform",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const serverTheme = cookieStore.get(THEME_COOKIE)?.value as Theme | undefined;

  return (
    <html
      lang="fr"
      data-theme={serverTheme === Theme.Dark ? "dark" : "light"}
      suppressHydrationWarning
    >
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider initialTheme={serverTheme}>
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

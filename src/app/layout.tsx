import { LanguageProvider } from "../i18n/language";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "Faultline" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}

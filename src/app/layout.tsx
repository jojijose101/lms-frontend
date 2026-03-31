import type { Metadata } from "next";
import "./globals.css";
import AppProvider from "@/src/lib/providers/app-provider";
import {env}  from "@/src/lib/config/env";

export const metadata: Metadata = {
  title: env.appName,
  description: "Scalable Learning Management System frontend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
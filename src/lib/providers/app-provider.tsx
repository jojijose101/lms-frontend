"use client";

import { ReactNode } from "react";
import { QueryProvider } from "./query-provider";

export default function AppProvider({ children }: { children: ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>;
}
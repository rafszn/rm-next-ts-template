"use client";

import { Toaster } from "sonner";
import { QueryProvider } from "./QueryContext";
import { ThemeProvider } from "./ThemeContext";
import { AuthContextProvider } from "./AuthContext";

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Toaster position="top-right" richColors={false} />
      <ThemeProvider>
        <QueryProvider>
          <AuthContextProvider>{children}</AuthContextProvider>
        </QueryProvider>
      </ThemeProvider>
    </>
  );
}

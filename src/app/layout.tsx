import "./globals.css";
import type { Metadata } from "next";
import { AppProvider } from "@/contexts/AppContext";
import { generalSans, satoshi } from "@/library/fonts";

export const metadata: Metadata = {
  title: "project-one",
  description: "Project one",
  icons: {
    icon: "favicon",
    apple: "favicon",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${generalSans.variable} ${satoshi.variable} antialiased`}
    >
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { MockProvider } from "./components/MockProvider";

export const metadata: Metadata = {
  title: "PhotoShare - Share Your Moments",
  description: "A modern photo sharing platform",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MockProvider>{children}</MockProvider>
      </body>
    </html>
  );
}

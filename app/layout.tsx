import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "EUGÉNIE CAFE",
  description: "Welcome to EUGÉNIE CAFE",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#faf8f6] text-[#2b2b2b]">{children}</body>
    </html>
  );
}


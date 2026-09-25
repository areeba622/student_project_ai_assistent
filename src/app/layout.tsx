import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Project Assistant",
  description: "Turn your project idea into a clear development plan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

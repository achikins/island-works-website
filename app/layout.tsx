import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  display: "swap",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: "Island Works | IT and software for NDIS providers",
  description:
    "Managed IT and software development for NDIS providers in Melbourne, Sydney, Adelaide and Tasmania.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={figtree.variable} suppressHydrationWarning>
      <head>
        {/* Marks scripting as available before paint, so no-script visitors still see every panel. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

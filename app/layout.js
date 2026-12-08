import { Onest, Unbounded } from "next/font/google";
import "./globals.scss";

const display = Unbounded({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Onest({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "GANG Collection — Bakı və Sumqayıt",
  description: "GANG Collection: Fall / Winter ’26 kolleksiyası. Bakı və Sumqayıt filialları.",
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

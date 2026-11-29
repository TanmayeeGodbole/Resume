import "./globals.css";
import { Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700"], variable: "--f-display" });
const body = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-body" });

export const metadata = {
  title: "TANMAYEE GODBOLE – Data Analyst & Data Engineer",
  description: "Portfolio of dashboards, data pipelines and internal tools.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

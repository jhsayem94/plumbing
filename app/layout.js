import { Inter, Playfair_Display } from "next/font/google";
import "@/app/globals.css";
import "leaflet/dist/leaflet.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair"
});

export const metadata = {
  title: "LutonPlumb | Professional Plumbing in Luton",
  description: "Expert plumbing services in Luton, Bedfordshire. Emergency call-outs, boiler repair, bathroom installation and more."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="lutonplumb">
      <body className={`${inter.variable} ${playfair.variable} bg-surface font-sans text-ink antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

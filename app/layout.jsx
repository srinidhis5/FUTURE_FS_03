import { Nunito, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import AnimatedBackground from "@/components/AnimatedBackground";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap"
});

export const metadata = {
  metadataBase: new URL("https://dksdolci.com"),
  title: {
    default: "DKS DOLCI | Boutique Cake Shop in Chennai",
    template: "%s | DKS DOLCI"
  },
  description:
    "DKS DOLCI is a Chennai boutique cake shop for handcrafted cakes, custom made orders, brownies, waffles, snacks, party items, and home delivery.",
  openGraph: {
    title: "DKS DOLCI",
    description:
      "Handcrafted cakes, custom made designs, fresh desserts, and celebration extras delivered across Chennai.",
    images: ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&h=630&q=90"],
    type: "website"
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${nunito.variable}`}>
      <body className="font-sans text-chocolate antialiased">
        <Providers>
          <AnimatedBackground />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

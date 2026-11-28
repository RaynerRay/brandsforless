import Header from "../shared/widgets/header";
import "./global.css";
import {
  Bricolage_Grotesque,
  Oregano,
  Poppins,
  Roboto,
} from "next/font/google";
import Providers from "./providers";
import Footer from "../shared/widgets/footer";

export const metadata = {
  title: "BrandsCorner",
  description: "BrandsCorner",
};

// Site-wide font (same family as the hero headline). Variable font, so every
// weight from 200 to 800 is available without listing them.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

// Kept so existing font-Roboto / font-Poppins / font-Oregano classes keep working.
// Remove these once nothing in the app uses them any more.
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const oregano = Oregano({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-oregano",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bricolage.className} ${bricolage.variable} ${roboto.variable} ${oregano.variable} ${poppins.variable} bg-[#f5f5f5] antialiased`}
      >
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
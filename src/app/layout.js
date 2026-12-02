
import { Geist, Geist_Mono } from "next/font/google";
import Cartprovider from "./context/cartcontext";
import "./globals.css";
import NavFooter from "./navbarfooter";
import Snowfall from "./snowfall/page";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Colors",
  description: "Colors",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Snowfall/>
        <Cartprovider>
<NavFooter>
  {children}
</NavFooter>

        </Cartprovider>
         </body>
    </html>
  );
}

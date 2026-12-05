
import "./globals.css";
import "../components/layout/Navbar.css";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export const metadata = {
  title: "OVO Solutions | Energy & Solutions",
  description:
    "Discover smarter energy solutions, renewable technology and a more sustainable future with OVO Solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

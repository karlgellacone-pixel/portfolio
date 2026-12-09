import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Karl Gellacone – Portfolio",
  description: "BSIT student at HCDC",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
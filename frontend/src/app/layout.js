import Navbar from "@/components/Navbar";
import "./globals.css";
import DarkModeProvider from "@/darkModeContext/DarkMode";
import Footer from "@/components/Footer";
import { Toaster } from "sonner";

export const metadata = {
  title: "Portfolio",
  description: "Let's discuss idea",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <DarkModeProvider>
          <Toaster position="top-right" richColors />
          <Navbar />
          {children}
          <Footer />
        </DarkModeProvider>
      </body>
    </html>
  );
}

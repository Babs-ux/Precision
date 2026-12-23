import { Montserrat, Montserrat_Alternates } from "next/font/google";
import Navbar from "@/components/Navbar";
import { Toaster } from 'sonner';
import "./globals.css";

const mont = Montserrat({
  subsets: ['latin'],
  weight: ['400','500','600','700'],
});

const mont_alt = Montserrat_Alternates({
  subsets: ['latin'],
  weight: ['400','500','600','700'],
});

export const metadata = {
  title: "Precision",
  description: "Custom car audio, security and fabrication built with precision",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${mont.className}`}>
      <body>
        <div className="w-full min-h-screen flex flex-col">
          {/* Navbar component */}
          <Navbar />

          {/* All other page content */}
          <main className="w-full">
            <Toaster position="top-right" richColors />
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

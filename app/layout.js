"use client";
import Footer from "./component/Footer";
import Navbar from "./component/Navbar";
import "./globals.css";
import { usePathname } from 'next/navigation';
import Providers from "@/Providers";
export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';
  
  return (
    <html lang="en">
      <body>
        <Providers>

        {!isLoginPage && <Navbar />}
        {children}
        {!isLoginPage && <Footer />}
        </Providers>
      </body>
    </html>
  )
}

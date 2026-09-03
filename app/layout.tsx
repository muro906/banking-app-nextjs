import type { Metadata } from "next";
import { Inter, IBM_Plex_Serif, } from "next/font/google";
import './globals.css';
import { cn } from "@/lib/utils";


const inter = Inter({ subsets: ["latin"] , variable: '--font-inter'});

const  ibmPflexSerif = IBM_Plex_Serif({subsets: ['latin'], weight: ['400', '700'],
  variable: '--font-ibm-pflex-serif'

})

export const metadata: Metadata = {
  title: "Horizon",
  description: "Horizon is a modern banking platform for anybody",
  icons: {
    icon: '/icons/logo.svg'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${ibmPflexSerif.variable}`}>{children}</body>
    </html>
  );
}

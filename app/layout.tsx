  import type { Metadata } from "next";
  import { Schibsted_Grotesk, Martian_Mono } from "next/font/google";
  import "./globals.css";
  import LightRays from "@/components/LightRays";
import Navbar from "@/components/NavBar";


  const schibstedGrotesk = Schibsted_Grotesk({
    variable: "--font-schibsted-grotesk",
    subsets: ["latin"],
  });

  const martianMono = Martian_Mono({
    variable: "--font-martian-mono",
    subsets: ["latin"],
  });

  export const metadata: Metadata = {
    title: "DevEvent",
    description: "The Hub For Every Dev Event that You Mustn't Miss",
  };

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="en">
        <body className={`relative ${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}>
          <Navbar/>
          <LightRays className="absolute inset-0 z-[-10] pointer-events-none min-h-screen"
                      raysOrigin="top-center-offset"
                      raysColor="#5dfeca"
                      raysSpeed={0.5}
                      lightSpread={0.9}
                      rayLength={1.4}
                      followMouse={true}
                      mouseInfluence={0.02}
                      noiseAmount={0}
                      distortion={0.01}
                      pulsating={false}
                      fadeDistance={1}
                      saturation={1}
          />


          <main className="absolute z-10 inset-0 top-20">

            {children}
          </main>
        </body>
      </html>
    );
  }

// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthInitializer from "@/src/components/AuthInitializer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Number Game | Spark Better Conversations",
  description: "Generate random questions and eliminate awkward silences. Play solo or host a real-time multiplayer room instantly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="lofi"> 
      {/* Note: I added data-theme="lofi" as a clean default DaisyUI theme, you can change this! */}
      <body className={inter.className}>
        <AuthInitializer /> {/* <-- Add the invisible component here */}
        
        {/* We will build our Navbar and main layout structure around children later */}
        <main className="min-h-screen bg-base-200">
          {children}
        </main>
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import {Poppins} from "next/font/google";
import "./globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["200", "300", "400"]
});

//SEO
export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = 'https://www.brainboosterz.com/';
  return {
    title: "BrainBoosters",
    description: "BrainBoosters is your go-to e-learning platform. Teachers share courses, students learn anytime—explore, teach, and grow together with ease.",
    generator: "v0.dev",
    keywords: [
      "online courses", 
      "teaching platform",
      "learning app",
      "educational app", 
      "course marketplace", 
      "virtual classroom", 
      "teacher tools", 
      "student learning", 
      "mobile learning", 
      "course management", 
      "video lessons", 
      "interactive learning", 
      "skill development", 
      "digital education", 
      "e-learning platform"
    ],
    authors: [{ name: "Brain Boosters", url: baseUrl }],
    creator: "Brain Boosters Team",
    publisher: "Brain Boosters",
    openGraph: {
      title: "BrainBoosters",
      description: "BrainBoosters is your go-to e-learning platform. Teachers share courses, students learn anytime—explore, teach, and grow together with ease.",
      url: baseUrl,
      siteName: "BrainBoosters",
      images: [
        {
          url: "/metaimg.webp",
          width: 1200,
          height: 630,
          alt: "BrainBoosters"
        }
      ],
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: "BrainBoosters",
      description: "BrainBoosters is your go-to e-learning platform. Teachers share courses, students learn anytime—explore, teach, and grow together with ease.",
      images: ["/metaimg.webp"]
    },
    metadataBase: new URL(baseUrl),
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased`}
      >
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}

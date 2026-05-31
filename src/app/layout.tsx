import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'Raybells | Nyeri\'s Favorite Food & Coffee Experience',
  description: 'Experience Raybells: Nyeri\'s modern restaurant for unforgettable pizza, premium Kenyan coffee, and a cozy atmosphere. Order now or reserve a table!',
  keywords: ["Raybells, Nyeri restaurant, pizza, coffee, gourmet burgers, luxury dining, fast delivery, cafe, Kenya food"],
  openGraph: {
    "title": "Raybells | Nyeri's Favorite Food & Coffee Experience",
    "description": "Experience Raybells: Nyeri's modern restaurant for unforgettable pizza, premium Kenyan coffee, and a cozy atmosphere. Order now or reserve a table!",
    "url": "https://www.raybells.com",
    "siteName": "Raybells",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/decorated-wedding-reception-venue-with-view-sea-through-windows_637285-1001.jpg",
        "alt": "Cinematic view of Raybells restaurant dishes"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Raybells | Nyeri's Favorite Food & Coffee Experience",
    "description": "Experience Raybells: Nyeri's modern restaurant for unforgettable pizza, premium Kenyan coffee, and a cozy atmosphere. Order now or reserve a table!",
    "images": [
      "http://img.b2bpic.net/free-photo/decorated-wedding-reception-venue-with-view-sea-through-windows_637285-1001.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

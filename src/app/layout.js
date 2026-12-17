
import "./globals.css";
import { brand } from "@/data/brand";

export const metadata = {
  metadataBase: new URL("https://auramadanicare.com"),

  title: {
    default: `${brand.name} | Layanan Homecare di Rumah`,
    template: `%s | ${brand.name}`,
  },

  description:
    "Aura Madani Care menyediakan layanan homecare, perawatan dan pendampingan pasien di rumah, terapi akupunktur, serta terapi keluhan saraf kejepit. Melayani Jakarta, Bogor, Depok, dan Bekasi.",

  applicationName: brand.name,

  keywords: [
    "Aura Madani Care",
    "homecare",
    "layanan homecare",
    "perawatan di rumah",
    "homecare Jakarta",
    "homecare Bogor",
    "homecare Depok",
    "homecare Bekasi",
    "perawatan luka di rumah",
    "pendampingan lansia",
    "akupunktur",
    "terapi keluhan saraf kejepit",
  ],

  icons: {
    icon: "/fav.svg",
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: brand.name,
    title: `${brand.name} | Layanan Homecare di Rumah`,
    description:
      "Informasi layanan perawatan dan pendampingan pasien di rumah dari Aura Madani Care. Melayani Jakarta, Bogor, Depok, dan Bekasi.",
    images: [
      {
        url: "https://images.pexels.com/photos/29372727/pexels-photo-29372727.jpeg?auto=compress&cs=tinysrgb&w=1200",
        width: 1200,
        height: 800,
        alt: "Ilustrasi pendampingan lansia di rumah",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${brand.name} | Layanan Homecare di Rumah`,
    description:
      "Informasi layanan perawatan dan pendampingan pasien di rumah dari Aura Madani Care.",
    images: [
      "https://images.pexels.com/photos/29372727/pexels-photo-29372727.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}


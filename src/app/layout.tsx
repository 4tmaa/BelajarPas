import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BelajarPas | Kuis Gaya Belajar untuk Siswa SMA & Mahasiswa",
  description:
    "Kenali gaya belajar Visual, Auditori, atau Kinestetik yang paling cocok untukmu lewat kuis singkat gratis dengan strategi belajar praktis.",
  openGraph: {
    title: "BelajarPas | Kuis Gaya Belajar untuk Siswa SMA & Mahasiswa",
    description:
      "Kenali gaya belajar Visual, Auditori, atau Kinestetik yang paling cocok untukmu lewat kuis singkat gratis dengan strategi belajar praktis.",
    type: "website",
    locale: "id_ID",
    siteName: "BelajarPas",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8FAFC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body>
        <a href="#main-content" className="skipLink">
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { SmoothScroll, LayoutWrapper } from "@/app/components/layout";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Namma Ulavan Dental Clinic & Advanced Implant Centre",
  description:
    "24-hour dental clinic and advanced implant centre in Kallimandayam and Thoppampatti, Tamil Nadu, led by Dr. S. Manoj.",
  icons: {
    icon: "/clinic-logo.jpg",
    apple: "/clinic-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body
        className="font-sans antialiased bg-white text-slate-900 selection:bg-clinic-primary/20 selection:text-clinic-dark"
        suppressHydrationWarning
      >
        <SmoothScroll />
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}

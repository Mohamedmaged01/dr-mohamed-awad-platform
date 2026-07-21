import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "د. محمد عوض | استشاري النساء والتوليد والحقن المجهري",
  description: "منصة متكاملة لعيادة الدكتور محمد عوض المتخصصة في النساء والتوليد، الحقن المجهري وأطفال الأنابيب، وجراحات المناظير. احجزي موعدك الآن.",
  keywords: "دكتور نساء وتوليد، حقن مجهري، أطفال أنابيب، جراحات مناظير، علاج العقم، متابعة الحمل، القاهرة",
  openGraph: {
    title: "د. محمد عوض | استشاري النساء والتوليد والحقن المجهري",
    description: "منصة متكاملة لعيادة الدكتور محمد عوض المتخصصة في النساء والتوليد، الحقن المجهري وأطفال الأنابيب، وجراحات المناظير.",
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="font-cairo antialiased">
        {children}
      </body>
    </html>
  );
}

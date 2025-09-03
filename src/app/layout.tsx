import type { Metadata } from 'next';
import './globals.css';
import { BRAND_NAME, CANONICAL_URL, OG_IMAGE_URL } from '@/config';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { Toaster } from '@/components/ui/toaster';

const title = `Social Media Agency That Drives Revenue | ${BRAND_NAME}`;
const description = `${BRAND_NAME} plans, produces, and optimizes social content that wins attention and drives revenue across TikTok, Instagram, YouTube, and LinkedIn. Get a free audit.`;

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(CANONICAL_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title,
    description,
    url: CANONICAL_URL,
    siteName: BRAND_NAME,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
        <link rel="manifest" href="/manifest.webmanifest" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground">Skip to main content</a>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

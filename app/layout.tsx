import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Heterodox News — News from Every Angle',
  description: 'News from every angle — left, right, and center. Heterodox Media brings you the full picture.',
  openGraph: {
    title: 'Heterodox News',
    description: 'News from every angle — left, right, and center.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><rect x='3' y='4' width='7' height='32' rx='1' fill='%23c0392b'/><rect x='30' y='4' width='7' height='32' rx='1' fill='%231a2744'/><rect x='3' y='4' width='34' height='7' rx='1' fill='%23c0392b'/><rect x='3' y='17' width='34' height='6' rx='1' fill='%231a2744'/></svg>",
        type: 'image/svg+xml',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=Inter:wght@300;400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;1,8..60,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" style={{ backgroundColor: '#ffffff', fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

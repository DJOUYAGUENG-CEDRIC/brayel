import './globals.css';
import { ASSISTANT_NAME } from '@/lib/config';

export const metadata = {
  title: ASSISTANT_NAME,
  description: 'Assistant de pronostics sportifs',
  icons: {
    icon: '/pcs.jpg',
    apple: '/pcs.jpg',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

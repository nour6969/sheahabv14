import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Eng. Shehab Elebady | The Math Star',
  description: 'Interactive and visually stunning web bio for Eng. Shehab Elebady.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className="antialiased overflow-x-hidden selection:bg-neon-cyan/30">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NoSlop — Stop Feeding the Slop Machine',
  description: 'Twitter/X is drowning in AI-generated garbage. We\'re here to flush it out.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

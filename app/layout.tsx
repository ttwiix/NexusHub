import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Google Classroom',
  description: 'Manage your classes, assignments, and grades.',
  icons: { icon: 'https://ssl.gstatic.com/classroom/favicon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

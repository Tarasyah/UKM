import type {Metadata} from 'next';
import './globals.css';
import { Compass } from 'lucide-react';

export const metadata: Metadata = {
  title: 'KampusNavigator',
  description: 'Temukan organisasi mahasiswa yang cocok untukmu',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <header className="py-4 px-4 sm:px-6 lg:px-8 bg-background/80 backdrop-blur-sm sticky top-0 z-10 border-b">
          <div className="mx-auto max-w-7xl flex items-center gap-2">
            <Compass className="text-primary h-8 w-8" />
            <h1 className="text-xl sm:text-2xl font-bold text-primary-foreground font-headline tracking-tight">KampusNavigator</h1>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}

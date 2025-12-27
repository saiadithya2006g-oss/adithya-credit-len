import type {Metadata} from 'next';
import { Inter } from 'next/font/google'
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase/client-provider';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'NBCFDC Credit Lens',
  description: 'AI/ML-based Credit Scoring Platform for NBCFDC',
};

export default async function RootLayout({
  children,
  params: {locale}
}: Readonly<{
  children: React.ReactNode;
  params: {locale: string};
}>) {
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning className={inter.variable}>
      <body className="font-body antialiased">
        <NextIntlClientProvider messages={messages}>
          <FirebaseClientProvider>
            {children}
          </FirebaseClientProvider>
        </NextIntlClientProvider>
        <Toaster />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'EduChain - Level up your learning with on-chain rewards',
  description: 'A decentralized platform for personalized Web3 education, featuring task management, token incentives, and verifiable credentials.',
  keywords: ['Web3', 'Education', 'Blockchain', 'NFT', 'Learning', 'Base'],
  authors: [{ name: 'EduChain Team' }],
  openGraph: {
    title: 'EduChain - Web3 Education Platform',
    description: 'Level up your learning with on-chain rewards and personalized paths.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            {children}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}

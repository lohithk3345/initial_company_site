import type { Metadata } from 'next';
import { Inter, Fira_Code } from 'next/font/google';
import './globals.css';
import { COMPANY_INFO } from '@/config/company';
import { ThemeProvider } from '@/components/ThemeProvider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-fira-code' });

export const metadata: Metadata = {
  title: `${COMPANY_INFO.name} — ${COMPANY_INFO.legalName}`,
  description: COMPANY_INFO.description,
  icons: {
    icon: '/images/axonrock-logo.png',
    apple: '/images/axonrock-logo.png',
  },
};

const themeInitScript = `
  (function() {
    try {
      var theme = localStorage.getItem('axonrock-theme') || 'obsidian-crimson';
      var mode = localStorage.getItem('axonrock-mode') || 'dark';
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.setAttribute('data-mode', mode);
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="obsidian-crimson"
      data-mode="dark"
      className={`${inter.variable} ${firaCode.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-surface text-ink font-sans antialiased selection:bg-accent-soft selection:text-accent">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
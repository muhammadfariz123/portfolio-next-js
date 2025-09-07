import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "Portfolio Fariz",
  description: "Portfolio website built with Next.js, Tailwind CSS, and shadcn",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className="bg-gray-50 dark:bg-black transition-colors duration-500"
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

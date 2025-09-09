import "./globals.css";
import { ThemeProvider } from "next-themes";
import TargetCursor from "../components/TargetCursor";
import GlobalLocationTime from "./components/GlobalLocationTime";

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
          {/* ✅ Cursor global */}
          <TargetCursor spinDuration={2} hideDefaultCursor={true} />

          {/* ✅ Lokasi & waktu global */}
          <GlobalLocationTime />

          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

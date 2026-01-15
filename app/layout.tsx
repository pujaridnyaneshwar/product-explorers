import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";
import { FavoritesProvider } from "@/hooks/FavoritesContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-gray-900 text-black dark:text-white transition-colors">
        <FavoritesProvider>
          <header className="flex justify-between p-4 border-b dark:border-gray-700">
            <h1 className="font-bold text-xl">Product Explorer</h1>
            <ThemeToggle />
          </header>
          {children}
        </FavoritesProvider>
      </body>
    </html>
  );
}

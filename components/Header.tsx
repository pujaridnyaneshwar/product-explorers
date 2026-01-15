import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b dark:border-slate-700">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">
          Product Explorer
        </h1>
        <ThemeToggle />
      </div>
    </header>
  );
}

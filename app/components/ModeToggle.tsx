"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const isDark = theme === "dark";

  return (
    <div className="flex items-center justify-center ">
      <button
        onClick={toggleTheme}
        className={`relative h-8 w-14 rounded-full p-1 transition-colors duration-300 focus:outline-none cursor-pointer ${
          isDark ? "bg-gray-700" : "bg-gray-300"
        }`}
        aria-label="Toggle dark mode"
      >
        <div
          className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
            isDark ? "translate-x-6" : "translate-x-0"
          }`}
        >
          <div className="flex items-center justify-center h-full w-full">
            {isDark ? (
              <Moon className="h-4 w-4 text-gray-800" />
            ) : (
              <Sun className="h-4 w-4 text-yellow-500" />
            )}
          </div>
        </div>
      </button>
    </div>
  );
}

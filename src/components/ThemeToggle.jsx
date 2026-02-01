import { useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-300
        ${isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}
      `}
    >
      <h1 className="text-4xl font-bold mb-6">
        {isDark ? "Dark Mode 🌙" : "Light Mode ☀️"}
      </h1>

      <button
        onClick={() => setIsDark(!isDark)}
        className={`px-6 py-3 rounded-lg text-lg font-medium transition
          ${isDark ? "bg-white text-gray-900" : "bg-gray-900 text-white"}
        `}
      >
        Toggle Theme
      </button>
    </div>
  );
}

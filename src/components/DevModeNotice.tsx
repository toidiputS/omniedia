import { useEffect, useState } from "react";

export default function DevModeNotice() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Only show in development
    if (!import.meta.env.DEV) {
      setIsVisible(false);
      return;
    }

    // Auto-hide after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible || !import.meta.env.DEV) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        <span className="text-sm font-medium">
          🚀 Development Mode - Auth Bypass Active
        </span>
        <button
          onClick={() => setIsVisible(false)}
          className="ml-2 text-white hover:text-gray-200"
        >
          ×
        </button>
      </div>
    </div>
  );
}

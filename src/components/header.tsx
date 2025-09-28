"use client";

import { useRouter } from "next/navigation";
import { Bell } from "lucide-react"; // icon library (install: npm i lucide-react)

export default function Header() {
  const router = useRouter();

  const handleLogout = () => {
    // later: clear auth state
    router.push("/login");
  };

  const toggleLang = () => {
    const lang = document.cookie.includes("locale=ar") ? "en" : "ar";
    document.cookie = `locale=${lang}; path=/`; 
    router.refresh(); 
  };

  return (
    <header className="bg-white shadow p-4 flex items-center justify-between">
      {/* Left: App name */}
      <h1 className="text-lg font-semibold">Logistics POC</h1>

      {/* Right: controls */}
      <div className="flex items-center gap-4">
        {/* Language toggle */}
        <button
          onClick={toggleLang}
          className="rounded border px-3 py-1 text-sm hover:bg-gray-100"
        >
          EN / AR
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-full hover:bg-gray-100">
          <Bell className="h-5 w-5 text-gray-600" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="rounded bg-indigo-600 px-3 py-1 text-white hover:bg-indigo-700"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

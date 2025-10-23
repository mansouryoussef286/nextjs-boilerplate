"use client";

import { useRouter } from "next/navigation";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs';
import NotificationBell from "./notifications";
import { ThemeToggle } from "./themeToggle";
import { SidebarTrigger } from "./ui/sidebar";

export default function Header() {
  const router = useRouter();

  const toggleLang = () => {
    const lang = document.cookie.includes("locale=ar") ? "en" : "ar";
    document.cookie = `locale=${lang}; path=/`;
    router.refresh();
  };

  return (
    <header className="bg-white dark:bg-neutral-900 shadow p-4 flex items-center justify-between">
      {/* Left: App name */}
      <div className="flex">
        <SidebarTrigger />
        <h1 className="text-lg font-semibold">Nextjs POC</h1>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-4">
        <ThemeToggle />
        {/* Language toggle */}
        <button
          onClick={toggleLang}
          className="rounded border px-3 py-1 text-sm hover:bg-gray-100"
        >
          EN / AR
        </button>

        {/* Notifications */}
        <NotificationBell />

        {/* Clerk buttons */}
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <SignInButton oauthFlow="popup" mode="modal">
            <button className="bg-[var(--primary)] text-white rounded-full font-medium text-sm sm:text-base h-8  sm:px-3 cursor-pointer">
              Sign In
            </button>
          </SignInButton>
          <SignUpButton>
            <button className="bg-[var(--primary)] text-white rounded-full font-medium text-sm sm:text-base h-8  sm:px-3 cursor-pointer">
              Sign Up
            </button>
          </SignUpButton>
        </SignedOut>
      </div>
    </header>
  );
}

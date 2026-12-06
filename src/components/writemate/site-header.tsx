"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatedButton } from "./button";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
  { name: "Docs", path: "/docs" },
  { name: "Support", path: "/support" },
];

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-theme-dark/80 backdrop-blur-lg border-b border-white/10"
          : "bg-theme-dark"
      }`}
    >
      <nav>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between py-4">
            <div>
              <Link href="/">
                <img src="/images/logo.svg" alt="WriteMate AI Logo" />
              </Link>
            </div>
            <div className="hidden lg:block">
              <ul className="flex space-x-8 [&>li>a]:font-normal [&>li>a]:py-4 [&>li>a]:inline-block [&>li>a]:hover:text-white">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.path}
                      className={`transition-colors duration-300 ${
                        pathname === item.path ? "text-white" : "text-white/60"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className=" sm:flex items-center">
              <div className="lg:flex hidden">
                <AnimatedButton
                  to="/signup"
                  text="Login"
                  className="font-mono hidden sm:inline-flex text-base px-6 py-3.5 ring ring-transparent font-medium -tracking-[0.2px] leading-5 text-white    transition-all duration-300"
                />
                <AnimatedButton
                  to="/signup"
                  text="Start for free"
                  className="font-mono hidden px-6 ring ring-white/40 sm:inline-flex text-base font-medium -tracking-[0.2px] leading-5 text-white py-3.5 hover:bg-white/10 transition-all duration-300"
                />
              </div>
              <div className="block lg:hidden ml-5">
                <button
                  onClick={() => setOpen(!open)}
                  className="text-white font-medium text-sm cursor-pointer"
                >
                  {open ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
                {open && (
                  <div className="absolute left-0 right-0 top-full mt-0 bg-theme-dark border-b border-white/20 shadow-lg">
                    <div className="max-w-7xl mx-auto px-6 py-4">
                      <ul className="space-y-4 [&>li>a]:hover:text-white [&>li>a]:font-normal [&>li>a]:block">
                        {navItems.map((item) => (
                          <li key={item.name}>
                            <Link
                              href={item.path}
                              onClick={() => setOpen(false)}
                              className={`transition-colors duration-300 ${
                                pathname === item.path ? "text-white" : "text-white/60"
                              }`}
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-col gap-4 sm:hidden">
                        <AnimatedButton
                          to="/signup"
                          text="Login"
                          className="font-mono text-center text-base px-6 py-3.5 ring ring-transparent font-medium -tracking-[0.2px] leading-5 text-white bg-white/10 hover:bg-white/20 transition-all duration-300 w-full"
                        />
                        <AnimatedButton
                          to="/signup"
                          text="Start for free"
                          className="font-mono text-center px-6 ring ring-white/40 text-base font-medium -tracking-[0.2px] leading-5 text-white py-3.5 hover:bg-white/10 transition-all duration-300 w-full"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

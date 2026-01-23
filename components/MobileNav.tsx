"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-light-100 hover:text-white transition-colors outline-none"
      >
        <Menu className="w-7 h-7" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="fixed inset-y-0 right-0 w-full max-w-[300px] blue-gradient-dark p-8 shadow-2xl animate-in slide-in-from-right duration-500 border-l border-white/5">
            <div className="flex items-center justify-between mb-12">
              <Link
                href="/"
                className="flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <Image src="/logo.svg" alt="logo" width={38} height={32} />
                <span className="text-primary-100 font-bold text-2xl tracking-tighter">
                  OraCruit
                </span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-light-400 hover:text-white transition-colors outline-none"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              <Link
                href="#how-it-works"
                onClick={() => setIsOpen(false)}
                className="text-xl font-semibold text-light-100 hover:text-primary-200 transition-all"
              >
                How It Works
              </Link>

              <div className="h-px bg-white/5 w-full" />

              <div className="flex flex-col gap-4 pt-4">
                <Link
                  href="/sign-in"
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-semibold text-light-100 hover:text-primary-200 transition-all"
                >
                  Sign In
                </Link>
                <Button
                  asChild
                  className="btn-primary w-full py-7 text-xl shadow-lg shadow-primary-200/10"
                >
                  <Link href="/sign-up" onClick={() => setIsOpen(false)}>
                    Get Started
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileNav;

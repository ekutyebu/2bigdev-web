"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Download, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/company", label: "Company" },
  { href: "/docs", label: "Docs" },
  { href: "/updates", label: "Updates" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/trust", label: "Trust" },
  { href: "/sponsors", label: "Sponsors" },
];

export default function UbuntuDock() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#140a13]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/images/logo.jpg"
            alt="2BigDev Logo"
            className="h-9 w-9 rounded-lg border border-white/20 object-cover shadow-md"
          />
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-white">2BigDev</span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-[#ffd2c1]">
              Open AI Suite
            </span>
          </div>
        </Link>

        {/* Desktop Ubuntu-style Pill Dock */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/12 bg-white/5 p-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#e95420] text-white shadow-[0_0_16px_rgba(233,84,32,0.45)]"
                    : "text-[#d9cfd7] hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/download"
            className="ubuntu-btn-primary hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </Link>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-white/10 bg-[#180d17]/98 px-4 pb-4 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    active ? "bg-[#e95420] text-white" : "text-[#d9cfd7] hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/download"
              onClick={() => setOpen(false)}
              className="ubuntu-btn-primary mt-2 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold"
            >
              <Download className="h-4 w-4" />
              Download Extension (.oxt)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

// components/Header.tsx
"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export type PageName = "About Us" | "Services" | "Contact Us";

const links: { page: PageName; hash: string }[] = [
  { page: "About Us", hash: "about" },
  { page: "Services", hash: "services" },
  { page: "Contact Us", hash: "contact" },
];

interface HeaderProps {
  currentPage: PageName;
  setCurrentPage: (page: PageName) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      const match = links.find((l) => l.hash === h);
      if (match) setCurrentPage(match.page);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [setCurrentPage]);

  const items = links.map((l) => (
    <a
      key={l.page}
      href={`#${l.hash}`}
      className={`hover:bg-[#2f9aff] ${
        currentPage === l.page ? "underline underline-offset-8" : ""
      }`}
      onClick={() => {
        setCurrentPage(l.page);
        setOpen(false);
      }}
    >
      {l.page}
    </a>
  ));

  return (
    <header className="relative z-20 flex items-center justify-between gap-4 pr-[calc(var(--logo)*0.07)] [--logo:clamp(180px,60vw,416px)]">
      <Image
        src="/data/vector_art/logo.webp"
        alt="PKJ Xeleritas Designs & Prints"
        width={416}
        height={70}
        className="h-auto w-[var(--logo)] -translate-x-[3.5%] -translate-y-[15%]"
      />

      {/* Wide screens */}
      <nav className="hidden shrink-0 translate-y-[calc(var(--logo)*0.035)] gap-4 whitespace-nowrap font-metropolis text-[22px] text-black min-[780px]:flex">
        {items}
      </nav>

      {/* Narrow screens */}
      <button
        type="button"
        className="-m-2 shrink-0 translate-y-[calc(var(--logo)*0.014)] p-2 min-[780px]:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <X color="#006dd4" className="size-[calc(var(--logo)*0.1)]" />
        ) : (
          <Menu color="#006dd4" className="size-[calc(var(--logo)*0.1)]" />
        )}
      </button>

      {open && (
        <nav className="absolute right-[calc(var(--logo)*0.07)] top-full flex min-w-44 flex-col gap-3 rounded-lg bg-[#a6ccff] p-4 font-metropolis text-[20px] text-black shadow-lg min-[780px]:hidden">
          {items}
        </nav>
      )}
    </header>
  );
}
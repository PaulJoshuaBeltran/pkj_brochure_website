// components/Header.tsx
"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const MIN_GAP = 24;
const NAV_MARGIN_R = 40; // matches mr-10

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
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);

  const go = (page: PageName) => {
    setCurrentPage(page);
    setOpen(false);
  };

  // Sync state <-> URL hash so links are shareable / back button works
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

  useEffect(() => {
    const header = headerRef.current;
    const logo = logoRef.current;
    const linksEl = linksRef.current;
    if (!header || !logo || !linksEl) return;

    const check = () => {
      const available = header.clientWidth - logo.offsetWidth - NAV_MARGIN_R;
      const needed = linksEl.offsetWidth + MIN_GAP;
      const shouldCollapse = needed > available;
      setCollapsed(shouldCollapse);
      if (!shouldCollapse) setOpen(false);
    };

    check();
    const ro = new ResizeObserver(check);
    ro.observe(header);
    ro.observe(logo);
    ro.observe(linksEl);
    document.fonts?.ready.then(check);

    return () => ro.disconnect();
  }, []);

  const linkClass = (page: PageName) =>
    `font-normal ${currentPage === page ? "underline underline-offset-8" : ""}`;

  return (
    <header
      ref={headerRef}
      className="relative z-20 flex items-center justify-between"
    >
      <Image
        ref={logoRef}
        src="/data/vector_art/logo.png"
        alt="PKJ Xeleritas Designs & Prints"
        width={416}
        height={70}
        className="max-w-none shrink-0 translate-x-[-3.5%] translate-y-[-2%]"
      />

      <nav className="mr-10 mt-12 flex shrink-0 items-center gap-4 whitespace-nowrap font-metropolis text-[22px] text-black">
        <div
          ref={linksRef}
          className={
            collapsed
              ? "pointer-events-none invisible absolute flex gap-4"
              : "flex gap-4"
          }
          aria-hidden={collapsed}
        >
          {links.map((l) => (
            <a
              key={l.page}
              href={`#${l.hash}`}
              className={linkClass(l.page)}
              tabIndex={collapsed ? -1 : 0}
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState(null, "", `#${l.hash}`);
                go(l.page);
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#2f9aff')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '')}
            >
              {l.page}
            </a>
          ))}
        </div>

        {collapsed && (
          <button
            className="rounded-md border-5 border-[#006dd4]"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#006dd4')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'transparent')}
          >
            {open ? <X color="#006dd4" /> : <Menu color="#006dd4" />}
          </button>
        )}
      </nav>

      {collapsed && open && (
        <div className="absolute right-10 top-full mt-2 flex min-w-44 flex-col gap-3 rounded-lg bg-[#a6ccff] p-4 font-metropolis text-[20px] text-black shadow-lg">
          {links.map((l) => (
            <a
              key={l.page}
              href={`#${l.hash}`}
              className={linkClass(l.page)}
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState(null, "", `#${l.hash}`);
                go(l.page);
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#2f9aff')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '')}
            >
              {l.page}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
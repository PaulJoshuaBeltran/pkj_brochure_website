// components/Header.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const MIN_GAP = 24;      // px of breathing room required between logo and links
const NAV_MARGIN_R = 40; // matches mr-10

const links = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    const logo = logoRef.current;
    const linksEl = linksRef.current;
    if (!header || !logo || !linksEl) return;

    const check = () => {
      // linksEl keeps its width even when collapsed (invisible + absolute),
      // so we can always measure the "full" nav.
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
    // fonts (Metropolis) can change text width after load
    document.fonts?.ready.then(check);

    return () => ro.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      className="relative z-10 flex items-center justify-between"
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
        {/* Links: always rendered so they can be measured; hidden when collapsed */}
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
            <Link
              key={l.href}
              href={l.href}
              className="font-normal"
              tabIndex={collapsed ? -1 : 0}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Menu: only when links no longer fit */}
        {collapsed && (
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        )}
      </nav>

      {collapsed && open && (
        <div className="absolute right-10 top-full mt-2 flex min-w-44 flex-col gap-3 rounded-lg bg-white p-4 font-metropolis text-[20px] text-black shadow-lg">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-normal"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
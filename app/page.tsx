// app/page.tsx
"use client";

import { useState } from "react";
import Header, { type PageName } from "@/components/Header";
import Introduction from "@/components/Introduction";
import Services from "@/components/Services";
import Contacts from "@/components/Contacts";

export default function Page() {
  const [currentPage, setCurrentPage] = useState<PageName>("About Us");

  return (
    <main className="relative flex min-h-screen flex-col text-white">
      <div className="bg-regular pointer-events-none fixed inset-0 z-0" />
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* All sections stay in the HTML for crawlers. "contents" keeps the layout unchanged. */}
      <div className={currentPage === "About Us" ? "contents" : "hidden"}>
        <Introduction />
      </div>
      <div className={currentPage === "Services" ? "contents" : "hidden"}>
        <Services />
      </div>
      <div className={currentPage === "Contact Us" ? "contents" : "hidden"}>
        <Contacts />
      </div>
    </main>
  );
}
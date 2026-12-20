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

      {currentPage === "About Us" && <Introduction />}
      {currentPage === "Services" && <Services />}
      {currentPage === "Contact Us" && <Contacts />}
    </main>
  );
}
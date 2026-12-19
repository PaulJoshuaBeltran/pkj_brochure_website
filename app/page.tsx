// app/page.tsx  (stays a server component)
import Header from "@/components/Header";

export default function Page() {
  return (
    <main className="relative min-h-screen text-white">
      <div className="bg-hero pointer-events-none fixed inset-0 z-0" />
      <Header/>
    </main>
  );
}
import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import CTA from "@/components/Home/CTA";
import Features from "@/components/Home/Features";
import Hero from "@/components/Home/Home";
import Preview from "@/components/Home/Preview";
import Stats from "@/components/Home/Stats";
import { ModeToggle } from "@/components/ui/modalToggle";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center  bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full flex-col items-center justify-between py-3 px-6 bg-white dark:bg-black sm:items-start">
        <Header />
        <Hero />
        <Features />
        <Preview />
        <Stats />
        <CTA />
        <div className="fixed bottom-4 right-4 block sm:hidden z-20 dark:bg-zinc-300 rounded-lg">
          <ModeToggle />
        </div>
        <Footer />
      </main>
    </div>
  );
}

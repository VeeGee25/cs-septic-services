import { About } from "@/components/About";
import { BookingBar } from "@/components/BookingBar";
import { Estimate } from "@/components/Estimate";
import { FinalCta } from "@/components/FinalCta";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Services } from "@/components/Services";
import { TopBar } from "@/components/TopBar";
import { TrustBar } from "@/components/TrustBar";

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main id="main">
        <Hero />
        {/* flow-root keeps the booking bar's negative margins inside this wrapper */}
        <div className="flow-root bg-white">
          <BookingBar />
          <TrustBar />
        </div>
        <Services />
        <About />
        <Process />
        <Estimate />
        <FinalCta />
      </main>
      <Footer />
      <FloatingCallButton />
      <RevealOnScroll />
    </>
  );
}

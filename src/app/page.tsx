import Header from "@/components/Header";
import Motion from "@/components/Motion";
import TrialModal from "@/components/TrialModal";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import {
  Faqs,
  FinalCta,
  FirstSession,
  Footer,
  Hero,
  Marquee,
  MobileCtaBar,
  Packages,
  Testimonials,
  WhoCanJoin,
  WhyPilates,
  WhyUs,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pb-20 sm:pb-0">
        <Hero />
        <Marquee />
        <WhyPilates />
        <WhoCanJoin />
        <WhyUs />
        <FirstSession />
        <Packages />
        <Testimonials />
        <Faqs />
        <FinalCta />
      </main>
      <Footer />
      <MobileCtaBar />
      <TrialModal />
      <WhatsAppFloat />
      <Motion />
    </>
  );
}

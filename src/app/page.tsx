import Header from "@/components/Header";
import {
  Faqs,
  FinalCta,
  FirstSession,
  Footer,
  Hero,
  MarqueeBand,
  MobileCtaBar,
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
        <MarqueeBand />
        <WhyPilates />
        <WhoCanJoin />
        <WhyUs />
        <FirstSession />
        <Testimonials />
        <Faqs />
        <FinalCta />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}

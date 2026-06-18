import { About } from "@/components/sections/About";
import { BeforeAfterGallery } from "@/components/sections/BeforeAfterGallery";
import { ClinicGallery } from "@/components/sections/ClinicGallery";
import { Contact } from "@/components/sections/Contact";
import { Doctors } from "@/components/sections/Doctors";
import { EmergencyBanner } from "@/components/sections/EmergencyBanner";
import { FAQ } from "@/components/sections/FAQ";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { Timeline } from "@/components/sections/Timeline";
import { TrustMetrics } from "@/components/sections/TrustMetrics";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <div id="home">
        <Hero />
      </div>
      <TrustMetrics />
      <About />
      <Doctors />
      <Services />
      <WhyChooseUs />
      <Timeline />
      <BeforeAfterGallery />
      <ClinicGallery />
      <Testimonials />
      <GoogleReviews />
      <FAQ />
      <Contact />
      <EmergencyBanner />
    </>
  );
}

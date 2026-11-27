import { ContactSection } from "@/components/contact/ContactSection";
import { About } from "@/components/home/About";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero, Highlights } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { TeamPreview } from "@/components/home/TeamPreview";
import { Therapies } from "@/components/home/Therapies";
import { WhyUs } from "@/components/home/WhyUs";
import { SocialSection } from "@/components/social/SocialSection";
import { pageMetadata } from "@/lib/content";

export const metadata = pageMetadata("index", "/");

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <Services />
      <Therapies />
      <About />
      <WhyUs />
      <TeamPreview />
      <SocialSection />
      <GalleryPreview />
      <Process />
      <ContactSection />
    </>
  );
}

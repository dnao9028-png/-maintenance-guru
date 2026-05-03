import { getSiteContent, defaultContent } from '@/lib/firestore';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Packages from '@/components/Packages';
import WhyUs from '@/components/WhyUs';
import Networking from '@/components/Networking';
import HowItWorks from '@/components/HowItWorks';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export const revalidate = 60; // ISR - revalidate every 60s

export default async function Home() {
  let content = defaultContent;
  try {
    content = await getSiteContent();
  } catch {
    content = defaultContent;
  }

  return (
    <main>
      <Navbar contact={content.contact} />
      <Hero content={content.hero} contact={content.contact} />
      <Services services={content.services} />
      <Packages packages={content.packages} />
      <WhyUs whyUs={content.whyUs} stats={content.stats} />
      <Networking />
      <HowItWorks />
      <ContactForm contact={content.contact} services={content.services} />
      <Footer contact={content.contact} services={content.services} />
    </main>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Treatments } from "@/components/site/Treatments";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { Booking } from "@/components/site/Booking";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { ScrollProgress } from "@/components/site/Floating";
import { FAQ } from "@/components/site/FAQ";
import { images } from "@/lib/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sanjeevani Dental Clinic & Implant Centre — Vadodara" },
      {
        name: "description",
        content:
          "Premium dental care & implant solutions in Manjalpur, Vadodara. Painless treatments, modern technology, 720+ happy patients. Book online — open till 9 PM.",
      },
      { property: "og:title", content: "Sanjeevani Dental Clinic & Implant Centre — Vadodara" },
      {
        property: "og:description",
        content:
          "Advanced dental care, implants, smile makeovers and family dentistry in Vadodara. Book your appointment today.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.og },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen overflow-x-hidden relative grain">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Treatments />
      <WhyChoose />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Booking />
      <Contact />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Dentist",
            name: "Sanjeevani Dental Clinic and Implant Centre",
            image: images.og,
            telephone: "+91-9427409241",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "Kashi Vishwanath Complex, opp. Bhathiji Mandir, Shivam Society, Manjalpur",
              addressLocality: "Vadodara",
              addressRegion: "Gujarat",
              postalCode: "390011",
              addressCountry: "IN",
            },
            openingHours: "Mo-Su 09:00-21:00",
            priceRange: "$$",
            aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "720" },
          }),
        }}
      />
    </main>
  );
}

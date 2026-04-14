"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumSizeLargeTitles"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Aesthetics",
          id: "aesthetics",
        },
        {
          name: "Beauty",
          id: "beauty",
        },
        {
          name: "Experience",
          id: "process",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Visit",
          id: "visit",
        },
      ]}
      brandName="Fake It"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Fake It Aesthetics & Beauty"
      description="Lashes, brows, lips, skin and the kind of subtle aesthetic work people *think* you've just been on holiday for. Booked in by Bristol's most loyal regulars since 2018."
      buttons={[
        {
          text: "Book on Booksy",
          href: "https://fakeitaesthetics.booksy.com",
        },
        {
          text: "Browse Treatments",
          href: "#aesthetics",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/lady-with-glowing-look-applying-face-cream-camera-using-moisturizer-sunscreen-cheeks-flawless-young-model-being-confident-positive-about-dermatology-products-self-love_482257-66629.jpg?_wi=1",
          imageAlt: "Aesthetic treatment session",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-charming-elegant-brunette-woman-sequins-mask-posing-black_149155-4807.jpg?_wi=1",
          imageAlt: "Studio atmosphere",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-young-woman-indoor_624325-3567.jpg",
          imageAlt: "Detail shot",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-model-sitting-studio_23-2148328771.jpg",
          imageAlt: "Clinic detail",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-portrait-woman-towel-after-shower-glowing-skin-skincare_169016-69606.jpg",
          imageAlt: "Result highlight",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-getting-eyebrow-treatment-from-specialist_23-2148845997.jpg",
          imageAlt: "Studio setup",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Bristol's Worst-Kept Secret"
      description="Established in 2018 in the heart of Redland, we are quietly responsible for half of the glow you see around town. We focus on results that look natural, feel effortless, and keep everyone guessing."
      metrics={[
        {
          value: "2,000+",
          title: "Treatments Delivered",
        },
        {
          value: "5.0",
          title: "Star Rating",
        },
        {
          value: "2018",
          title: "Est. Year",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/room-with-massage-tables-wall-with-lights-it_188544-36461.jpg"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="aesthetics" data-section="aesthetics">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Clinic Side",
          description: "Anti-wrinkle, lip filler, skin boosters, and dermaplaning delivered with a light touch and professional expertise.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-woman-going-through-microblading-procedure_23-2149102656.jpg",
            imageAlt: "Aesthetic Treatment",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/horizontal-banner-with-jade-roller-guasha_23-2149446532.jpg",
            imageAlt: "Injection Detail",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/lady-with-glowing-look-applying-face-cream-camera-using-moisturizer-sunscreen-cheeks-flawless-young-model-being-confident-positive-about-dermatology-products-self-love_482257-66629.jpg?_wi=2",
          imageAlt: "modern skin care aesthetic treatment",
        },
        {
          title: "Beauty Side",
          description: "Russian volumes, brow lamination, HD brows, and luxury lash lifts to keep you perfectly maintained.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/system-dental-brackets-dentist-office_627829-9493.jpg",
            imageAlt: "Lash Service",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-woman-going-through-microblading-treatment_23-2149102657.jpg",
            imageAlt: "Brow Shaping",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-charming-elegant-brunette-woman-sequins-mask-posing-black_149155-4807.jpg?_wi=2",
          imageAlt: "modern skin care aesthetic treatment",
        },
      ]}
      showStepNumbers={false}
      title="Aesthetics & Beauty"
      description="We blend clinic-grade injectable precision with the relaxing, high-end care of a boutique beauty studio."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          tag: "Aesthetics",
          price: "£165",
          period: "Per Area",
          description: "Anti-wrinkle injections",
          button: {
            text: "Book Now",
            href: "https://fakeitaesthetics.booksy.com",
          },
          featuresTitle: "Includes:",
          features: [
            "Consultation",
            "Precision Application",
            "Aftercare Advice",
          ],
        },
        {
          id: "p2",
          tag: "Lashes",
          price: "£75",
          period: "Full Set",
          description: "Russian Volume Lashes",
          button: {
            text: "Book Now",
            href: "https://fakeitaesthetics.booksy.com",
          },
          featuresTitle: "Includes:",
          features: [
            "Custom Mapping",
            "High-Grade Adhesive",
            "Refined Volume",
          ],
        },
        {
          id: "p3",
          tag: "Skin",
          price: "£55",
          period: "60 Mins",
          description: "Dermaplaning Facial",
          button: {
            text: "Book Now",
            href: "https://fakeitaesthetics.booksy.com",
          },
          featuresTitle: "Includes:",
          features: [
            "Deep Cleansing",
            "Dermaplaning",
            "Soothing Finish",
          ],
        },
      ]}
      title="Clear Pricing"
      description="No hidden costs. No consultation fees on first bookings. The price you see is what you pay."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Lucy R.",
          role: "Google Client",
          testimonial: "Honestly the best in Bristol. The work is so subtle nobody can ever tell, which is exactly what I want.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-caucasian-brunette-woman-with-smile-her-face-looks-camera-pink-background-lifestyle-concept_197531-31360.jpg",
        },
        {
          id: "t2",
          name: "Amelia P.",
          role: "Booksy Client",
          testimonial: "Got my Russian lashes done and they were the best set I've ever had. Lasted five weeks easily.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-beautiful-blond-lady-white-dress-looking-camera-pretty-lady-posing-indoors_549566-350.jpg",
        },
        {
          id: "t3",
          name: "Charlotte M.",
          role: "First-timer",
          testimonial: "First time having lip filler and I was terrified. Came out looking like myself just slightly better.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-face-young-blond-woman-with-clean-fresh-skin-natural-make-up-white-background-model-without-make-up-nude_639032-1183.jpg",
        },
        {
          id: "t4",
          name: "Sophie B.",
          role: "Regular Client",
          testimonial: "Brow lamination here is unbeatable. Last for ages and the shape is always perfect.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-creating-dermatology-skincare-campaign-promoting-natural-face-cream-moisturizer-beauty-routine-beauty-model-applying-serum-face-advertise-imperfections_482257-62834.jpg",
        },
        {
          id: "t5",
          name: "Emma K.",
          role: "Local Guide",
          testimonial: "Been coming here for years for everything from brows to lips. Never had a bad experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-albino-woman_23-2150283461.jpg",
        },
      ]}
      title="What Everyone's Saying"
      description="Quietly responsible for half of Redland's glow. Here is what our regulars think."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Ready when you are"
      title="Book the thing nobody needs to know about."
      description="Live availability, instant confirmation, no awkward DMs. Booksy holds the slot the moment you tap."
      buttons={[
        {
          text: "Book on Booksy",
          href: "https://fakeitaesthetics.booksy.com",
        },
        {
          text: "DM on Instagram",
          href: "https://www.instagram.com/fake_it_aesthetics_bristol/",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "The Studio",
          items: [
            {
              label: "Aesthetics",
              href: "#aesthetics",
            },
            {
              label: "Beauty",
              href: "#beauty",
            },
            {
              label: "Experience",
              href: "#process",
            },
            {
              label: "Reviews",
              href: "#testimonials",
            },
          ],
        },
        {
          title: "Visit",
          items: [
            {
              label: "10 Chandos Road, Bristol",
            },
            {
              label: "07932 708747",
            },
            {
              label: "hello@fakeitaesthetics.co.uk",
            },
          ],
        },
        {
          title: "Hours",
          items: [
            {
              label: "Tue-Fri: 10am-8pm",
            },
            {
              label: "Sat: 9am-5pm",
            },
          ],
        },
      ]}
      bottomLeftText="© 2026 Fake It Aesthetics & Beauty."
      bottomRightText="Quietly responsible for Redland's glow."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

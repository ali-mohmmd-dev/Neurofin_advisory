"use client";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import slide1 from "@/assets/slide-1.jpg";
import slide2 from "@/assets/slide-2.jpg";
import slide3 from "@/assets/slide-3.jpg";
import slide4 from "@/assets/slide-4.jpg";
import slide5 from "@/assets/slide-5.jpg";
import slide6 from "@/assets/slide-6.jpg";

const features = [
  { title: "Expert Team", description: "A dedicated team of certified professionals with deep domain expertise across industries.", image: slide1 },
  { title: "Proven Track Record", description: "Trusted by hundreds of businesses for consistent, high-quality financial advisory.", image: slide2 },
  { title: "Tech-Driven Solutions", description: "Leveraging cutting-edge tools and automation for faster, more accurate financial management.", image: slide3 },
  { title: "Personalized Approach", description: "Customized strategies tailored to your unique business goals and challenges.", image: slide4 },
  { title: "End-to-End Support", description: "From planning to execution, we provide seamless support across all financial functions.", image: slide5 },
  { title: "Global Standards", description: "Services aligned with international accounting and auditing standards for maximum credibility.", image: slide6 },
];

const FeaturesSection = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: false, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  );

  return (
    <section id="features" className="py-10 md:py-24 px-6">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-5xl font-medium font-heading text-foreground leading-tight mb-12">
          Why <br /> Choose <span className="text-primary">Us</span>
        </h2>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex-[0_0_calc(100%/1)] sm:flex-[0_0_calc((100%+2rem)/2)] md:flex-[0_0_calc((100%-2rem)/3)] min-w-0"
              >
                <div className="relative aspect-[4/6] rounded-xl overflow-hidden group">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 via-foreground/20 to-transparent" />
                  <div className="absolute top-0 left-0 right-0 p-8 md:p-12">
                    <h3 className="text-2xl font-semibold font-heading text-primary-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-md text-primary-foreground/70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;


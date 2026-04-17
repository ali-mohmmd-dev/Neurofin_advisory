"use client";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    quote: "Vertex & Co. transformed our financial operations. Their attention to detail and proactive advisory gave us the confidence to scale aggressively.",
    name: "Ananya Sharma",
    company: "TechNova Solutions",
    initials: "AS",
  },
  {
    quote: "Their tax planning strategies saved us significant costs while keeping us fully compliant. A truly exceptional team of professionals.",
    name: "Rajesh Menon",
    company: "GreenBuild Constructions",
    initials: "RM",
  },
  {
    quote: "From audit to advisory, they've been our go-to firm for over five years. Reliable, knowledgeable, and always a step ahead.",
    name: "Priya Patel",
    company: "MediCare Hospitals",
    initials: "PP",
  },
  {
    quote: "Their startup advisory was instrumental during our Series A. They handled everything from compliance to investor-ready financials seamlessly.",
    name: "Vikram Joshi",
    company: "FinLeap Technologies",
    initials: "VJ",
  },
  {
    quote: "We trust Vertex & Co. with our entire financial ecosystem. They bring clarity, structure, and strategic depth to everything they do.",
    name: "Deepa Nair",
    company: "Luxe Retail Group",
    initials: "DN",
  },
];

const TestimonialsSection = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: false, align: "start", slidesToScroll: 1 },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  return (
    <section id="testimonials" className="pt-10 pb-24 md:pt-[var(--px100)] md:pb-[var(--px160)] px-6">
      <div className="container mx-auto">
        <h2 className="sub-heading mb-12">
          What Our<br /> <span className="text-primary">Clients</span> Say
        </h2>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex-[0_0_calc(100%-3rem)] sm:flex-[0_0_calc((100%/2)+2rem)] md:flex-[0_0_calc((100%/3)-1rem)]  min-w-0"
              >

                <div className=" aspect-[4/6] relative p-6 md:p-[var(--px60)] h-full flex flex-col justify-center">
                  <video src="/videos/video-gradient.webm" autoPlay loop muted className="w-full h-full z-[-1] absolute top-0 left-0 object-cover" />
                  <p className="md:text-[length:var(--px30)] text-base text-black font-medium !leading-[1.5] mb-8">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-sm font-semibold text-primary-foreground">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.company}</p>
                    </div>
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

export default TestimonialsSection;


"use client";


const services = [
  { title: "Audit & Assurance", description: "Comprehensive statutory and internal audit services ensuring regulatory compliance and financial transparency for your organization." },
  { title: "Tax Planning & Advisory", description: "Strategic tax planning, compliance, and advisory solutions to optimize your tax position and minimize liabilities." },
  { title: "Corporate Finance", description: "Expert guidance on mergers, acquisitions, valuations, and capital structuring to fuel your business growth." },
  { title: "Risk & Compliance", description: "Proactive risk assessment and compliance frameworks to safeguard your business against regulatory challenges." },
  { title: "Business Restructuring", description: "Tailored restructuring strategies to streamline operations, reduce costs, and enhance organizational efficiency." },
  { title: "GST & Indirect Taxes", description: "End-to-end GST compliance, return filing, and advisory services to keep your indirect tax obligations in order." },
  { title: "Forensic Accounting", description: "Detailed forensic investigations and litigation support to detect fraud and resolve complex financial disputes." },
  { title: "Wealth Management", description: "Personalized wealth management and investment advisory services to grow and protect your financial assets." },
  { title: "Startup Advisory", description: "From incorporation to fundraising, comprehensive support to help startups navigate their financial journey." },
];

const ServicesSection = () => {
  return (
    <section id="services" className="pb-12 pt-16 md:pb-10 md:pt-36 px-6">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-5xl font-medium font-heading text-foreground leading-tight mb-6">
          Solutions That<br />
          <span className="text-primary">Drive Results</span>
        </h2>
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Scrollable right column */}
          <div className="lg:w-[45%]">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`py-6 border-t border-line ${index === services.length - 1 ? "border-b" : ""}`}
              >
                <h3 className="text-xl font-medium font-heading text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-md text-muted-foreground leading-relaxed max-w-[500px]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>


          {/* Sticky left column */}
          <div className="md:w-[55%] w-full md:self-start md:sticky md:top-6">
            <div className="aspect-square">
              <video
                autoPlay
                loop
                muted
                playsInline
                src="/videos/hero-video.mp4"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section >
  );
};

export default ServicesSection;


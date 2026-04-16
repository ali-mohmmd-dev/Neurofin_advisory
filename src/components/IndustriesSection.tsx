"use client";
const industries = [
  {
    title: "Healthcare & Pharma",
    description: "Comprehensive regulatory compliance, financial reporting, and advisory services tailored for hospitals, clinics, and pharmaceutical companies, ensuring accuracy, transparency, and adherence to evolving industry standards."
  },
  {
    title: "Real Estate & Construction",
    description: "Specialized support in project financing, cost audits, and tax advisory for real estate developers and construction firms, helping manage large-scale projects efficiently and profitably."
  },
  {
    title: "Manufacturing",
    description: "End-to-end financial solutions including cost optimization, GST compliance, and statutory audits, designed to improve operational efficiency and maintain regulatory compliance in manufacturing businesses."
  },
  {
    title: "Technology & Startups",
    description: "Strategic support for fast-growing tech companies, including fundraising assistance, financial structuring, and compliance management to scale operations with confidence."
  },
  {
    title: "Retail & E-Commerce",
    description: "Comprehensive financial management solutions covering inventory control, tax planning, and reporting systems for omni-channel retailers operating in dynamic market environments."
  },
  {
    title: "Education & Non-Profit",
    description: "Dedicated audit, compliance, and financial advisory services for educational institutions and NGOs, ensuring accountability, transparency, and effective fund utilization."
  },
  {
    title: "Banking & Financial Services",
    description: "Robust risk management, regulatory audits, and compliance solutions designed to meet the complex requirements of banks and financial institutions."
  }
]

const IndustriesSection = () => {
  return (
    <section id="industries" className="py-10 md:py-24 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sticky left column */}
          <div className="md:w-[50%] md:self-start md:sticky md:top-24">

            <h2 className="text-4xl md:text-5xl font-medium font-heading text-foreground leading-tight mb-6 max-w-[500px]">
              Expertise Across Diverse <span className="text-primary">Sectors</span>
            </h2>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3 text-sm font-medium rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Get in Touch
            </a>
          </div>

          {/* Right column */}
          <div className="md:w-[50%] border-l border-line pl-8">
            {industries.map((item, index) => (
              <div
                key={item.title}
                className={`py-6 ${index !== 0 ? "border-t border-line" : ""}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                  <div className="w-full md:w-2/5">
                    <h3 className="text-lg font-medium font-heading text-foreground whitespace-nowrap">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-full md:w-3/5">
                    <p className="text-md text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section >
  );
};

export default IndustriesSection;


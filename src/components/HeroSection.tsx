"use client";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative h-screen py-24 px-6 flex items-center justify-center supports-[height:100svh]:h-[100svh]"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        src="/videos/hero-video.mp4"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute h-full w-full top-0 left-0 z-[10] bg-black/50"></div>
      <div className="relative z-10 container mx-auto ">
        <h1 className="text-5xl md:text-[clamp(0px,5.06vw,80px)] font-medium font-heading text-primary-foreground leading-none mb-6 md:mb-2 md:max-w-[var(--px900)]">
          Your Trusted Partner in{" "}
          <span className="text-accent-green">Financial Excellence</span>
        </h1>
        <div className="flex md:items-center flex-row flex-wrap gap-6 md:gap-10 mt-5 md:mt-10">
          <div className="gap-2">
            <p className="text-primary-foreground/80 text-2xl md:text-3xl mb-1">
              1000
              <span className="text-accent-green">+</span>
            </p>
            <p className="text-primary-foreground/80 text-md md:text-md ">
              Happy Clients
            </p>
          </div>
          <div className="gap-2 ">
            <p className="text-primary-foreground/80 text-2xl md:text-3xl mb-1">
              500
              <span className="text-accent-green">+</span>
            </p>
            <p className="text-primary-foreground/80 text-md ">
              Successful Registrations
            </p>
          </div>

          <div className="gap-2 ">
            <p className="text-primary-foreground/80 text-2xl mb-1">
              50
              <span className="text-accent-green">+</span>
            </p>
            <p className="text-primary-foreground/80 text-md ">
              Employees Working
            </p>
          </div>
        </div>
        {/* <a
          href="#services"
          className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Explore Our Services
        </a> */}
      </div>
    </section>
  );
};

export default HeroSection;


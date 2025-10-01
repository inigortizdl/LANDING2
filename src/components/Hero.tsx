const Hero = () => {
  return (
    <section className="px-6 py-16 bg-background">
      <div className="max-w-full sm:max-w-4xl lg:max-w-6xl mx-auto text-center"> {/* Caja más ancha en móvil */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[6rem] font-normal font-inter text-foreground leading-[1.1] mb-8"> {/* Texto h1 más grande en móvil */}
          Your personalized
          <br />
          digital wellbeing system
        </h1>
        <p className="text-xl sm:text-2xl text-muted-foreground mt-20">
          Transform your habits. Transform your life.
        </p>
      </div>
    </section>
  );
};

export default Hero;

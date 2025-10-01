const TrustIndicators = () => {
  const partners = [
    {
      name: "VITAGYM",
      logo: "/vivagym.png" // Asegúrate de que el nombre del archivo sea correcto, antes era /vitagym-logo.png
    },
    {
      name: "Forus",
      logo: "/forus.png"
    },
    {
      name: "Fitness",
      logo: "/social.png"
    },
    {
      name: "medpass",
      logo: "/medpass.png"
    },
    {
      name: "Clinica",
      logo: "/clinica.png"
    },
    {
      name: "Xplor",
      logo: "/xplor.png"
    }
  ];

  return (
    <section className="px-6 py-12 bg-background">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-muted-foreground mb-8">Trusted by:</p>
        {/* Mantengo el gap-16 por ahora, pero se puede reducir si es necesario */}
        <div className="flex flex-wrap justify-center items-center gap-16 opacity-60">
          {partners.map((partner, index) => (
            <div key={index} className="flex items-center justify-center">
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                className={`w-auto object-contain filter grayscale hover:grayscale-0 transition-all duration-300 ${
                  partner.logo === "/clinica.png" ? "h-14" : "h-9" // Hacemos clinica.png más grande
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;

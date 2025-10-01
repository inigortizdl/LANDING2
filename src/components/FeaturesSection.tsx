// Ya no necesitamos importar los iconos de lucide-react si los reemplazas por imágenes
// import { Brain, Shield, TrendingUp, Heart } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      image: "/evolving.png", // Asegúrate de que esta sea la ruta correcta en tu carpeta public
      title: (
        <>
          Intelligent, Evolving<br />
          Health Coach
        </>
      ),
      description: ""
    },
    {
      image: "/personalized.png", // Asegúrate de que esta sea la ruta correcta en tu carpeta public
      title: (
        <>
          Proactive, Personalized
          <br />
          Prevention
        </>
      ),
      description: ""
    },
    {
      image: "/continuous.png", // Asegúrate de que esta sea la ruta correcta en tu carpeta public
      title: (
        <>
          Continuous, Adaptive
          <br />
          Health Guidance
        </>
      ),
      description: ""
    },
    {
      image: "/all.png", // Asegúrate de que esta sea la ruta correcta en tu carpeta public
      title: <>Integrated, All-in-One<br />Health Ecosystem</>,
      description: ""
    }
  ];

  return (
    <section className="px-6 py-16 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold font-inter text-foreground mb-6">
            Your Health, Our Intelligence
          </h2>
          <p className="text-lg font-inter text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            MyVitale is your comprehensive digital health coach, evolving with you through AI-powered, proprietary algorithms, and science-based, best-in-class programs for physical activity, nutrition, stress management, and healthy habits. It delivers daily support—automated yet deeply personalized—to help prevent, manage, and improve your physical and mental well-being, addressing both, wellness goals, and chronic conditions with a holistic approach.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <img
                  src={feature.image}
                  alt={`${feature.title} icon`}
                  className="w-14 h-14 object-contain" // Corregido de w-13 h-13 a w-14 h-14
                />
              </div>
              <h3 className="font-semibold font-inter text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm font-inter text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

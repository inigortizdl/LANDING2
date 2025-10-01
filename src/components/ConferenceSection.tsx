import { Button } from "@/components/ui/button";

const ConferenceSection = () => {
  return (
    <section className="px-6 py-16 bg-gradient-to-br from-pink-50 from-20% to-orange-50 to-70%">
      <div className="max-w-4xl mx-auto text-center">
        {/* Añadido font-inter a h2 */}
        <h2 className="text-5xl font-bold font-inter text-foreground mb-6">
          Meet us at HLTH Europe 2025
        </h2>
        {/* Añadido font-inter a p */}
        <p className="text-lg font-inter text-muted-foreground mb-8 max-w-full mx-auto leading-snug">
          Join MyVitale at Europe’s leading healthcare innovation event, from June 16–19, 2025, in Amsterdam.
          <br />
          Experience how we’re transforming personalized, AI-powered health into real-world impact.
        </p>
        <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-6 rounded-full text-lg flex flex-col items-center gap-1 leading-snug mx-auto w-fit min-w-[220px]">
          <span className="px-2">Meet us in Amsterdam!</span>
        </Button>
        
        <div className="mt-12 flex justify-center">
          <div className="relative">
            <img
              src="/app.png"
              alt="MyVitale app"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConferenceSection;



const LifestyleSection = () => {
  return (
    <section className="px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl relative overflow-hidden">
          <div className="flex justify-center">
            <img
              src="/myvitale.png"
              alt="MyVitale lifestyle"
              // CLASES MODIFICADAS AQUÍ:
              className="w-full max-w-full object-contain rounded-2xl shadow-lg" // Eliminado h-80, cambiado a object-contain, y max-w-full
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LifestyleSection;

import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="w-full px-6 py-8 bg-background relative"> {/* Añadir relative al header */}
      <div className="max-w-7xl mx-auto flex items-center justify-center h-full"> {/* Contenedor para centrar el logo */}
        <img src="/logo.png" alt="MyVitale Logo" className="h-20 object-contain" />
      </div>
      <Button 
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white px-16 rounded-full hidden sm:flex items-center justify-center h-16" // Aumentado padding horizontal a px-16
      >
        Login
      </Button>
       {/* Si quieres el botón visible en móvil pero debajo, lo pones fuera de este div */}
        <div className="sm:hidden flex justify-center mt-16"> {/* Aumentado mt-10 a mt-12 para más separación */}
            <Button 
                className="bg-orange-500 hover:bg-orange-600 text-white px-16 rounded-full flex items-center justify-center h-16" // Aumentado padding horizontal a px-16
            >
                Login
            </Button>
        </div>
    </header>
  );
};

export default Header;

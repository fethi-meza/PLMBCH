import { Phone, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-plumber.jpg";

const Hero = () => {
  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="accueil" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Plombier professionnel au travail"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm text-secondary-foreground px-4 py-2 rounded-full mb-6 animate-fade-in-up">
            <Clock className="w-4 h-4" />
            <span className="font-semibold">Service d'urgence 24h/24 - 7j/7</span>
          </div>

          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Plombier &amp; Chauffagiste
            <span className="text-secondary block mt-2">Expert à Grenoble</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Intervention rapide pour tous vos besoins en plomberie et chauffage. 
            Devis gratuit, tarifs transparents et satisfaction garantie.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button
              variant="hero"
              size="xl"
              onClick={scrollToServices}
              className="group"
            >
              Découvrir nos services
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Button>
            <Button
              variant="outline"
              size="xl"
              onClick={() => (window.location.href = "tel:0774133638")}
              className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-foreground"
            >
              <Phone className="w-5 h-5" />
              07 74 13 36 38
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-lg">
              <Shield className="w-8 h-8 text-secondary" />
              <div>
                <p className="font-semibold text-white">Certifiés RGE</p>
                <p className="text-sm text-white/80">Professionnels agréés</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-lg">
              <Clock className="w-8 h-8 text-secondary" />
              <div>
                <p className="font-semibold text-white">Intervention 24h/24</p>
                <p className="text-sm text-white/80">Urgences comprises</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-lg">
              <Phone className="w-8 h-8 text-secondary" />
              <div>
                <p className="font-semibold text-white">Devis gratuit</p>
                <p className="text-sm text-white/80">Sans engagement</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

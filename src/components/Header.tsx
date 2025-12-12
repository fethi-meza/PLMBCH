import { Phone, Menu, X } from "lucide-react";
import logo from "@/assets/logo-new.svg";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50 shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center shadow-medium">
              <img src={logo} alt="Plombier & Chauffage" className="w-6 h-6 object-contain" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-heading text-xl font-bold text-foreground">Plombier &amp; Chauffage</h1>
              <p className="text-xs text-muted-foreground">Expert à votre service</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("accueil")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("tarifs")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Tarifs
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Contact
            </button>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="tel:0774133638" className="flex items-center gap-2 text-primary hover:text-primary-hover transition-colors">
              <Phone className="w-5 h-5" />
              <span className="font-semibold hidden lg:inline">07 74 13 36 38</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground hover:text-primary"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("accueil")}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Accueil
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("tarifs")}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Tarifs
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Contact
              </button>
              <a href="tel:0774133638" className="flex items-center gap-2 py-2 text-primary font-semibold">
                <Phone className="w-5 h-5" />
                07 74 13 36 38
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

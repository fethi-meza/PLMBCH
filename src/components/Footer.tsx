import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo-new.svg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
         
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                {/*----------------------------------------- Colonne 1: Logo et description ---------------------------------*/}
                <img src={logo} alt="Plombier & Chauffage" className="w-6 h-6 object-contain" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground">Plombier &amp; Chauffage</h3>
                <p className="text-sm text-muted-foreground">Expert à votre service</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Votre partenaire de confiance pour tous vos travaux de plomberie et chauffage à Grenoble et en Auvergne-Rhône-Alpes.
            </p>
          </div>

          {/* Colonne 2: Services */}
          <div>
            <h4 className="font-heading text-lg font-bold text-foreground mb-4">Nos Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                  Plomberie générale
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                  Installation chauffage
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                  Réparation chaudière
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                  Détection de fuites
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                  Rénovation salle de bain
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                  Urgences 24h/24
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 3: Contact */}
          <div>
            <h4 className="font-heading text-lg font-bold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary" />
                <a href="tel:0774133638" className="text-muted-foreground hover:text-primary transition-colors">
                  07 74 13 36 38
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-secondary" />
                <a href="mailto:BATI.PLOBMIRE@GMAL.COM" className="text-muted-foreground hover:text-primary transition-colors">
                  BATI.PLOBMIRE@GMAL.COM
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">
                  123 Avenue de la République<br />
                   123 Grenoble, France
                </span>
              </li>
            </ul>
          </div>

          {/* Colonne 4: Réseaux sociaux et horaires */}
          <div>
            <h4 className="font-heading text-lg font-bold text-foreground mb-4">Suivez-nous</h4>
            <div className="flex gap-3 mb-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-muted hover:bg-primary rounded-lg flex items-center justify-center transition-colors text-foreground hover:text-primary-foreground"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-muted hover:bg-primary rounded-lg flex items-center justify-center transition-colors text-foreground hover:text-primary-foreground"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-muted hover:bg-primary rounded-lg flex items-center justify-center transition-colors text-foreground hover:text-primary-foreground"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            <h4 className="font-heading text-sm font-bold text-foreground mb-2">Horaires d'ouverture</h4>
            <p className="text-sm text-muted-foreground">
              Lun - Ven : 8h00 - 19h00<br />
              Sam : 9h00 - 17h00<br />
              <span className="text-secondary font-semibold">Urgences : 24h/24 - 7j/7</span>
            </p>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>
              © {currentYear} Plombier &amp; Chauffage. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">
                Mentions légales
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contactez-nous
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une question ? Un besoin urgent ? Notre équipe est à votre écoute
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-card p-8 rounded-xl shadow-soft border border-border">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                Nos Coordonnées
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Téléphone</p>
                    <a href="tel:0774133638" className="text-primary hover:text-primary-hover text-lg font-semibold">
                      07 74 13 36 38
                    </a>
                    <p className="text-sm text-muted-foreground">Disponible 24h/24</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Email</p>
                    <a href="mailto:BATI.PLOBMIRE@GMAL.COM" className="text-primary hover:text-primary-hover">
                      BATI.PLOBMIRE@GMAL.COM
                    </a>
                    <p className="text-sm text-muted-foreground">Réponse sous 2h</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Adresse</p>
                    <p className="text-foreground">123 Avenue de la République</p>
                    <p className="text-foreground">123 Grenoble, France</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Horaires</p>
                    <p className="text-foreground">Lun - Ven : 8h00 - 19h00</p>
                    <p className="text-foreground">Sam : 9h00 - 17h00</p>
                    <p className="text-secondary font-semibold mt-1">Urgences : 24h/24</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Zone d'intervention */}
            <div className="bg-gradient-to-r from-primary to-primary-hover p-8 rounded-xl shadow-medium">
              <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-4">
                Zone d'Intervention
              </h3>
              <p className="text-primary-foreground/90 mb-4">
                Nous intervenons dans tout Grenoble et la petite couronne :
              </p>
              <div className="grid grid-cols-2 gap-2 text-primary-foreground/90">
                <div>• Grenoble (tous arrondissements)</div>
                <div>• Saint-Martin-d’Hères</div>
                <div>• Échirolles </div>
                <div>• Seyssinet-Pariset</div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-card rounded-xl shadow-soft border border-border overflow-hidden h-[600px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d42299.29380939118!2d5.71554!3d45.1842335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478af48bd689be6f%3A0x618c10cd6e995398!2sGrenoble%2C%20France!5e1!3m2!1sfr!2sdz!4v1765534701528!5m2!1sfr!2sdz" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Notre localisation à Grenoble"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import { Clock, Award, Euro, Shield, Phone, CheckCircle } from "lucide-react";

const advantages = [
  {
    icon: Clock,
    title: "Intervention Rapide",
    description: "Nous intervenons dans l'heure qui suit votre appel pour les urgences. Service disponible 24h/24 et 7j/7.",
  },
  {
    icon: Award,
    title: "Techniciens Certifiés",
    description: "Tous nos plombiers sont qualifiés RGE et régulièrement formés aux dernières normes et techniques.",
  },
  {
    icon: Euro,
    title: "Prix Transparents",
    description: "Devis gratuit et détaillé avant toute intervention. Aucune surprise, nos tarifs sont clairement affichés.",
  },
  {
    icon: Shield,
    title: "Travail Garanti",
    description: "Garantie de 2 ans sur toutes nos installations et réparations. Votre satisfaction est notre priorité.",
  },
  {
    icon: Phone,
    title: "Service d'Urgence",
    description: "Une fuite ? Une panne de chauffage ? Notre équipe d'urgence est joignable jour et nuit.",
  },
  {
    icon: CheckCircle,
    title: "Matériel Premium",
    description: "Nous utilisons uniquement des équipements et pièces de marques reconnues pour garantir la durabilité.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="tarifs" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Pourquoi Nous Choisir ?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des professionnels qualifiés à votre service pour tous vos travaux de plomberie et chauffage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <div
                key={index}
                className="bg-card p-8 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 border border-border group hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-secondary to-secondary-hover rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-secondary-foreground" />
                </div>

                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  {advantage.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Section */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary-hover rounded-2xl p-8 md:p-12 text-center shadow-strong">
          <h3 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Plus de 15 ans d'expérience
          </h3>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Des milliers de clients satisfaits nous font confiance pour leurs installations et dépannages. 
            Rejoignez-les dès aujourd'hui !
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-5xl font-bold text-secondary mb-2">2500+</p>
              <p className="text-primary-foreground/80">Clients satisfaits</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-secondary mb-2">15+</p>
              <p className="text-primary-foreground/80">Années d'expérience</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-secondary mb-2">24h/24</p>
              <p className="text-primary-foreground/80">Service d'urgence</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-secondary mb-2">100%</p>
              <p className="text-primary-foreground/80">Satisfaction client</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

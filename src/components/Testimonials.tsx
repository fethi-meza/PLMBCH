import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

const testimonials = [
  {
    name: "Marie Dubois",
    location: "Paris 15ème",
    rating: 5,
    text: "Intervention rapide et efficace pour une fuite d'eau. Le plombier était professionnel, à l'écoute et le tarif très correct. Je recommande vivement !",
    service: "Réparation fuite",
  },
  {
    name: "Jean Martin",
    location: "Paris 10ème",
    rating: 5,
    text: "Installation de ma nouvelle chaudière à condensation. Travail soigné, conseil pertinent et respect des délais. Équipe au top !",
    service: "Installation chauffage",
  },
  {
    name: "Sophie Laurent",
    location: "Paris 18ème",
    rating: 5,
    text: "Rénovation complète de ma salle de bain. Résultat magnifique et conforme à mes attentes. Professionnels sérieux et ponctuels.",
    service: "Rénovation salle de bain",
  },
  {
    name: "Thomas Bernard",
    location: "Paris 7ème",
    rating: 5,
    text: "Dépannage en urgence un dimanche soir pour une panne de chaudière. Intervention dans l'heure, problème résolu rapidement. Merci !",
    service: "Urgence chauffage",
  },
  {
    name: "Isabelle Petit",
    location: "Paris 12ème",
    rating: 5,
    text: "Détection et réparation d'une fuite cachée. Équipement moderne, travail propre et prix transparent. Très satisfaite du service.",
    service: "Détection de fuite",
  },
  {
    name: "Philippe Moreau",
    location: "Paris 5ème",
    rating: 5,
    text: "Entretien annuel de ma chaudière et débouchage de canalisations. Service complet et professionnel. Je les appelle tous les ans maintenant.",
    service: "Entretien",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Témoignages Clients
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez ce que nos clients disent de nos services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-medium transition-all duration-300 border-border bg-card"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-foreground mb-4 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Service Badge */}
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
                {testimonial.service}
              </div>

              {/* Author */}
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Google Reviews Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-card border border-border rounded-xl px-8 py-4 shadow-soft">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-secondary text-secondary" />
              ))}
            </div>
            <div className="text-left">
              <p className="font-bold text-foreground text-lg">4.9/5</p>
              <p className="text-sm text-muted-foreground">Sur Google Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

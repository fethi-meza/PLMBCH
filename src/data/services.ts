import { Wrench, Flame, AlertCircle, Droplets, Bath, Clock as ClockIcon, LucideIcon } from "lucide-react";
import plomberieImg from "@/assets/service-plomberie.jpg";
import chauffageImg from "@/assets/service-chauffage.jpg";
import reparationImg from "@/assets/service-reparation.jpg";
import fuiteImg from "@/assets/service-fuite.jpg";
import renovationImg from "@/assets/service-renovation.jpg";
import urgenceImg from "@/assets/service-urgence.jpg";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  image: string;
  duration: string;
  faqs: ServiceFAQ[];
}

export const services: Service[] = [
  {
    id: "plomberie-generale",
    icon: Wrench,
    title: "Plomberie générale",
    description: "Installation, réparation et entretien de tous vos équipements sanitaires. Robinetterie, tuyauterie, évacuation.",
    features: ["Installation sanitaire", "Réparation robinets", "Débouchage canalisations"],
    image: plomberieImg,
    duration: "1-3 heures",
    faqs: [
      {
        question: "Quels types d'équipements sanitaires installez-vous ?",
        answer: "Nous installons tous types d'équipements : lavabos, éviers, WC, bidets, douches, baignoires, robinetterie, chauffe-eau et systèmes de filtration d'eau."
      },
      {
        question: "Combien coûte une intervention de plomberie standard ?",
        answer: "Le tarif dépend de la nature de l'intervention. Un diagnostic initial permet d'établir un devis précis et gratuit avant tout travail."
      },
      {
        question: "Intervenez-vous pour les copropriétés ?",
        answer: "Oui, nous intervenons aussi bien chez les particuliers que dans les copropriétés, avec une facturation adaptée aux syndics."
      },
      {
        question: "Proposez-vous des contrats d'entretien ?",
        answer: "Oui, nous proposons des contrats d'entretien annuels pour garantir le bon fonctionnement de vos installations et prévenir les pannes."
      }
    ]
  },
  {
    id: "chauffage",
    icon: Flame,
    title: "Installation & Entretien Chauffage",
    description: "Pose et maintenance de chaudières, radiateurs et systèmes de chauffage central pour votre confort optimal.",
    features: ["Chaudières gaz/fioul", "Radiateurs", "Pompes à chaleur"],
    image: chauffageImg,
    duration: "2-4 heures",
    faqs: [
      {
        question: "Quel type de chaudière recommandez-vous ?",
        answer: "Cela dépend de votre logement et de vos besoins. Les chaudières à condensation sont très performantes, mais les pompes à chaleur offrent un excellent rendement énergétique."
      },
      {
        question: "L'entretien annuel de la chaudière est-il obligatoire ?",
        answer: "Oui, l'entretien annuel est obligatoire par la loi pour les chaudières gaz et fioul. Nous délivrons une attestation d'entretien conforme."
      },
      {
        question: "Combien de temps dure l'installation d'une chaudière ?",
        answer: "L'installation d'une chaudière prend généralement entre 1 et 2 jours selon la complexité du chantier et le type de chaudière."
      },
      {
        question: "Proposez-vous des aides pour le financement ?",
        answer: "Nous vous accompagnons dans les démarches pour obtenir les aides disponibles : MaPrimeRénov', CEE, TVA réduite, etc."
      }
    ]
  },
  {
    id: "reparation-chaudiere",
    icon: AlertCircle,
    title: "Réparation de chaudière",
    description: "Diagnostic rapide et réparation de pannes de chaudière. Intervention d'urgence pour rétablir votre chauffage.",
    features: ["Diagnostic panne", "Réparation urgente", "Remplacement pièces"],
    image: reparationImg,
    duration: "1-2 heures",
    faqs: [
      {
        question: "Quels sont les signes d'une panne de chaudière ?",
        answer: "Absence de chauffage ou d'eau chaude, bruits inhabituels, codes d'erreur, odeur de gaz ou fumée sont des signes à prendre au sérieux."
      },
      {
        question: "Intervenez-vous sur toutes les marques ?",
        answer: "Oui, nos techniciens sont formés pour intervenir sur toutes les marques : Saunier Duval, Viessmann, De Dietrich, Chaffoteaux, etc."
      },
      {
        question: "Combien de temps pour une réparation ?",
        answer: "La plupart des réparations sont effectuées en 1 à 2 heures si les pièces sont disponibles. Sinon, nous commandons la pièce en express."
      },
      {
        question: "Que faire en cas d'odeur de gaz ?",
        answer: "Coupez immédiatement l'arrivée de gaz, aérez, ne touchez aucun interrupteur et appelez-nous en urgence ou le numéro Urgence Gaz (0 800 47 33 33)."
      }
    ]
  },
  {
    id: "detection-fuites",
    icon: Droplets,
    title: "Détection de fuites",
    description: "Recherche et réparation de fuites d'eau avec équipement professionnel. Protection de votre habitation.",
    features: ["Caméra thermique", "Détection électronique", "Réparation étanche"],
    image: fuiteImg,
    duration: "1-2 heures",
    faqs: [
      {
        question: "Comment détectez-vous les fuites cachées ?",
        answer: "Nous utilisons des technologies avancées : caméras thermiques, détecteurs acoustiques et gaz traceur pour localiser les fuites sans destruction."
      },
      {
        question: "Faut-il casser les murs pour trouver une fuite ?",
        answer: "Non, grâce à nos équipements de détection, nous localisons précisément la fuite pour limiter au maximum les travaux de démolition."
      },
      {
        question: "Combien coûte une recherche de fuite ?",
        answer: "Le coût varie selon la complexité. Nous établissons un devis après diagnostic initial. La recherche peut être prise en charge par votre assurance."
      },
      {
        question: "Pouvez-vous fournir un rapport pour l'assurance ?",
        answer: "Oui, nous fournissons un rapport détaillé avec photos et localisation de la fuite pour votre déclaration de sinistre auprès de votre assurance."
      }
    ]
  },
  {
    id: "renovation-salle-bain",
    icon: Bath,
    title: "Rénovation salle de bain",
    description: "Conception et rénovation complète de votre salle de bain. Design moderne et fonctionnel.",
    features: ["Douche italienne", "Baignoire balnéo", "Carrelage mural"],
    image: renovationImg,
    duration: "3-7 jours",
    faqs: [
      {
        question: "Combien de temps dure une rénovation complète ?",
        answer: "Une rénovation complète de salle de bain prend généralement entre 5 et 10 jours selon l'ampleur des travaux et la surface."
      },
      {
        question: "Proposez-vous un service clé en main ?",
        answer: "Oui, nous gérons l'ensemble du projet : conception, plomberie, électricité, carrelage, peinture et installation des équipements."
      },
      {
        question: "Puis-je utiliser ma salle de bain pendant les travaux ?",
        answer: "Nous organisons les travaux pour minimiser la gêne. Si possible, nous maintenons un point d'eau fonctionnel pendant le chantier."
      },
      {
        question: "Quelles sont les tendances actuelles ?",
        answer: "Douches à l'italienne, vasques posées, robinetterie noire mate, carrelage grand format et éclairage LED intégré sont très demandés."
      }
    ]
  },
  {
    id: "urgence-24h",
    icon: ClockIcon,
    title: "Intervention urgence 24h/24",
    description: "Service d'urgence disponible jour et nuit, 7j/7. Intervention rapide en cas de fuite, panne ou sinistre.",
    features: ["Dispo 24h/24", "Intervention rapide", "Tous types urgences"],
    image: urgenceImg,
    duration: "30min-1h",
    faqs: [
      {
        question: "Quel est le délai d'intervention en urgence ?",
        answer: "Nous intervenons généralement dans les 30 minutes à 1 heure selon votre localisation dans Paris et la petite couronne."
      },
      {
        question: "Les tarifs sont-ils majorés la nuit ?",
        answer: "Les interventions de nuit, week-end et jours fériés peuvent faire l'objet d'une majoration. Le tarif exact est communiqué par téléphone avant déplacement."
      },
      {
        question: "Quelles urgences traitez-vous ?",
        answer: "Fuites d'eau importantes, ruptures de canalisation, pannes de chaudière, WC bouchés, dégâts des eaux et toute situation nécessitant une intervention immédiate."
      },
      {
        question: "Que dois-je faire en attendant votre arrivée ?",
        answer: "Coupez l'arrivée d'eau générale en cas de fuite, coupez le gaz si nécessaire, et protégez vos biens des dégâts des eaux si possible."
      }
    ]
  },
];

export const getServiceById = (id: string): Service | undefined => {
  return services.find(service => service.id === id);
};

import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getServiceById } from "@/data/services";

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const service = getServiceById(id || "");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="font-heading text-3xl font-bold text-foreground mb-4">
              Service non trouvé
            </h1>
            <Link to="/">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour à l'accueil
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative h-[400px] md:h-[500px]">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-12">
              <Link to="/#services" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour aux services
              </Link>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center shadow-medium">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="flex items-center gap-3 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-foreground">{service.duration}</span>
                </div>
              </div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                {service.title}
              </h1>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="prose prose-lg max-w-none mb-12">
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-12">
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                    Ce que nous proposons
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="bg-card border border-border rounded-lg p-4 text-center shadow-soft"
                      >
                        <div className="w-3 h-3 rounded-full bg-secondary mx-auto mb-3" />
                        <p className="font-medium text-foreground">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQs */}
                <div>
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                    Questions fréquentes
                  </h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {service.faqs.map((faq, idx) => (
                      <AccordionItem
                        key={idx}
                        value={`faq-${idx}`}
                        className="bg-card border border-border rounded-lg px-6 shadow-soft"
                      >
                        <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-28">
                  <div className="bg-gradient-to-br from-primary to-primary-hover p-8 rounded-xl shadow-medium text-primary-foreground">
                    <h3 className="font-heading text-2xl font-bold mb-4">
                      Besoin d'aide ?
                    </h3>
                    <p className="text-primary-foreground/90 mb-6">
                      Appelez-nous pour un devis gratuit ou pour toute question sur ce service.
                    </p>
                    <a href="tel:0774133638">
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full bg-background/10 border-background text-background hover:bg-background hover:text-foreground"
                      >
                        <Phone className="w-5 h-5 mr-2" />
                        07 74 13 36 38
                      </Button>
                    </a>
                  </div>

                  <div className="mt-6 bg-card border border-border rounded-xl p-6 shadow-soft">
                    <h4 className="font-heading text-lg font-bold text-foreground mb-4">
                      Durée estimée
                    </h4>
                    <div className="flex items-center gap-3">
                      <Clock className="w-6 h-6 text-primary" />
                      <span className="text-2xl font-bold text-foreground">{service.duration}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Durée moyenne d'intervention
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServiceDetail;

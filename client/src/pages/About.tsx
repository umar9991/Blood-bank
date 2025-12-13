import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Heart, Shield, Clock, Users, CheckCircle2, AlertTriangle, Droplet, Building2 } from "lucide-react";

const eligibilityCriteria = [
  { text: "Be between 18-65 years of age", eligible: true },
  { text: "Weigh at least 110 lbs (50 kg)", eligible: true },
  { text: "Be in good general health", eligible: true },
  { text: "Have not donated blood in the last 56 days", eligible: true },
  { text: "Have no history of blood-borne diseases", eligible: true },
  { text: "Not currently taking blood thinners", eligible: true },
];

const faqs = [
  {
    question: "How long does a blood donation take?",
    answer: "The actual blood donation takes about 8-10 minutes. However, the entire process, including registration, mini-physical, and refreshments, takes about 45 minutes to an hour.",
  },
  {
    question: "Is blood donation safe?",
    answer: "Yes, blood donation is very safe. All equipment used is sterile, used only once, and then discarded. You cannot get any disease from donating blood.",
  },
  {
    question: "How often can I donate blood?",
    answer: "You can donate whole blood every 56 days (8 weeks). Platelet donors can give every 7 days, up to 24 times a year.",
  },
  {
    question: "What should I do before donating?",
    answer: "Get a good night's sleep, eat a healthy meal, drink plenty of fluids, and bring a valid ID. Avoid fatty foods before donation.",
  },
  {
    question: "What happens to my blood after donation?",
    answer: "Your blood is tested, processed, and separated into components (red cells, platelets, plasma). Each component can help different patients with specific needs.",
  },
  {
    question: "Can I donate if I have a tattoo?",
    answer: "In most cases, yes. If your tattoo was applied by a licensed facility using sterile equipment, you can typically donate after 3-12 months, depending on local regulations.",
  },
];

const hospitalPartners = [
  "City General Hospital",
  "Memorial Medical Center",
  "St. Mary's Hospital",
  "Regional Health System",
  "University Hospital",
  "Children's Medical Center",
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-card border-b py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Droplet className="h-8 w-8 text-primary" />
            </div>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-about-title">
              About BloodLink
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              BloodLink is a modern blood donation platform connecting donors with those in need. 
              Our mission is to make blood donation accessible, efficient, and life-saving for everyone.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" data-testid="section-donation-process">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              The Donation Process
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Blood donation is a simple, safe process that takes about an hour from start to finish
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { step: 1, title: "Registration", desc: "Sign in and complete a brief health questionnaire", icon: Users },
              { step: 2, title: "Mini Physical", desc: "Quick check of temperature, pulse, blood pressure, and hemoglobin", icon: Shield },
              { step: 3, title: "Donation", desc: "The actual blood draw takes only 8-10 minutes", icon: Heart },
              { step: 4, title: "Refreshments", desc: "Enjoy snacks and drinks while you rest for 15 minutes", icon: Clock },
            ].map((item) => (
              <Card key={item.step} className="p-6 text-center relative overflow-visible" data-testid={`card-process-${item.step}`}>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center text-sm">
                  {item.step}
                </div>
                <div className="pt-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card border-y" data-testid="section-eligibility">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                Eligibility Criteria
              </h2>
              <p className="text-muted-foreground">
                To donate blood, you must meet the following basic requirements
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {eligibilityCriteria.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-lg bg-background border"
                  data-testid={`item-eligibility-${index}`}
                >
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-800 dark:text-amber-200">Important Note</p>
                  <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                    These are general guidelines. Additional eligibility requirements may apply based on your health history and local regulations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" data-testid="section-faq">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Find answers to common questions about blood donation
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="border rounded-lg px-4" data-testid={`accordion-faq-${index}`}>
                  <AccordionTrigger className="text-left font-medium py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card border-y" data-testid="section-partners">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Hospital Partners
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We work with leading healthcare institutions to ensure blood reaches those who need it most
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {hospitalPartners.map((hospital, index) => (
              <Card key={index} className="p-4 text-center" data-testid={`card-partner-${index}`}>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <p className="text-xs font-medium text-muted-foreground">{hospital}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">
            Ready to Save Lives?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Join our community of blood donors and make a difference in someone's life today.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" data-testid="button-about-register">
              <Heart className="h-5 w-5 mr-2" />
              Register as a Donor
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

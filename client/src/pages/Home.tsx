import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BloodGroupGrid } from "@/components/BloodGroupIcon";
import { StatsCounter } from "@/components/StatsCounter";
import { Heart, AlertTriangle, Users, Shield, Clock, CheckCircle2, Droplet } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { BloodGroup, BloodGroupStats } from "@shared/schema";

export default function Home() {
  const { data: statsData } = useQuery<{ bloodGroupStats: BloodGroupStats[] }>({
    queryKey: ["/api/donors/stats"],
  });

  const bloodGroupCounts: Record<BloodGroup, number> = {
    "A+": 0, "A-": 0, "B+": 0, "B-": 0, "AB+": 0, "AB-": 0, "O+": 0, "O-": 0,
  };

  if (statsData?.bloodGroupStats) {
    statsData.bloodGroupStats.forEach((stat) => {
      bloodGroupCounts[stat.bloodGroup] = stat.available;
    });
  }

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 py-16 md:py-24">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary animate-float" />
          <div className="absolute bottom-20 right-20 w-24 h-24 rounded-full bg-primary animate-float" style={{ animationDelay: "1s" }} />
          <div className="absolute top-40 right-1/4 w-16 h-16 rounded-full bg-primary animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">      
              <div className="space-y-4">
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight" data-testid="text-hero-title">
                  Donate Blood,
                  <span className="block text-primary">Save Lives</span >
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed" data-testid="text-hero-subtitle">
                  Join thousands of heroes who give the gift of life. Every donation can save up to three lives. Register today and become a lifesaver.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8" data-testid="button-hero-register">
                    <Heart className="h-5 w-5 mr-2" />
                    Become a Donor
                  </Button>
                </Link>
                <Link href="/emergency">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto text-lg px-8 animate-pulse-emergency"
                    data-testid="button-hero-emergency"
                  >
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Need Blood Urgently?
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span>Safe & Secure</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span>Quick Registration</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-5 w-5 text-primary" />
                  <span>Verified Donors</span>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative w-full max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full blur-3xl" />
                <div className="relative bg-card rounded-2xl shadow-xl p-8 border">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                      <Droplet className="h-12 w-12 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-center mb-2">Every Drop Counts</h3>
                  <p className="text-muted-foreground text-center text-sm mb-6">
                    One donation can save up to 3 lives. Be someone's hero today.
                  </p>
                  <div className="grid grid-cols-4 gap-3">
                    {(["A+", "B+", "O+", "AB+"] as BloodGroup[]).map((group) => (
                      <div
                        key={group}
                        className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm mx-auto"
                      >
                        {group}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsCounter />

      <section className="py-16 md:py-24 bg-background" data-testid="section-blood-availability">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-availability-title">
              Blood Availability
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Check real-time availability of blood types. Click on any blood group to find donors.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <BloodGroupGrid
              stats={bloodGroupCounts}
              size="xl"
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/search">
              <Button size="lg" variant="outline" data-testid="button-view-all-donors">
                <Users className="h-5 w-5 mr-2" />
                View All Donors
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card border-y" data-testid="section-how-it-works">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simple steps to save lives through blood donation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                title: "Register",
                description: "Fill out a simple form with your details and blood group information.",
                icon: Users,
              },
              {
                step: "02",
                title: "Get Matched",
                description: "When someone needs blood, we match them with compatible donors nearby.",
                icon: Heart,
              },
              {
                step: "03",
                title: "Save Lives",
                description: "Donate blood at a nearby center and help save up to 3 lives.",
                icon: Shield,
              },
            ].map((item, index) => (
              <Card key={item.step} className="p-6 text-center relative overflow-visible" data-testid={`card-step-${index + 1}`}>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary text-primary-foreground font-heading font-bold flex items-center justify-center text-sm">
                  {item.step}
                </div>
                <div className="pt-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-primary-foreground" data-testid="section-cta">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-lg">
            Join our community of blood donors and help save lives. Registration takes less than 5 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto px-8" data-testid="button-cta-register">
                Register Now
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="w-full sm:w-auto px-8 border-primary-foreground/20 text-primary-foreground bg-primary-foreground/10" data-testid="button-cta-learn-more">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

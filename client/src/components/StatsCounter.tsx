import { useEffect, useState, useRef } from "react";
import { Users, Heart, Activity, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  icon: typeof Users;
}

function AnimatedNumber({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const startTime = Date.now();
            const animate = () => {
              const elapsed = Date.now() - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easeOutQuart = 1 - Math.pow(1 - progress, 4);
              setDisplayValue(Math.floor(value * easeOutQuart));
              if (progress < 1) {
                requestAnimationFrame(animate);
              }
            };
            animate();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <div ref={ref} className="font-heading text-4xl md:text-5xl font-bold text-foreground">
      {displayValue.toLocaleString()}
    </div>
  );
}

interface StatsCounterProps {
  stats?: {
    totalDonors: number;
    livesSaved: number;
    activeRequests: number;
    hospitalPartners: number;
  };
}

export function StatsCounter({ stats }: StatsCounterProps) {
  const defaultStats: StatItem[] = [
    { label: "Registered Donors", value: stats?.totalDonors ?? 2547, icon: Users },
    { label: "Lives Saved", value: stats?.livesSaved ?? 8923, suffix: "+", icon: Heart },
    { label: "Active Requests", value: stats?.activeRequests ?? 34, icon: Activity },
    { label: "Hospital Partners", value: stats?.hospitalPartners ?? 126, icon: Building2 },
  ];

  return (
    <section className="py-16 bg-card border-y" data-testid="section-stats">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {defaultStats.map((stat, index) => (
            <Card
              key={stat.label}
              className="p-6 text-center animate-count-up"
              style={{ animationDelay: `${index * 100}ms` }}
              data-testid={`card-stat-${index}`}
            >
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-7 w-7 text-primary" />
                </div>
              </div>
              <div className="flex items-center justify-center gap-1">
                <AnimatedNumber value={stat.value} />
                {stat.suffix && (
                  <span className="font-heading text-3xl md:text-4xl font-bold text-primary">
                    {stat.suffix}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-2" data-testid={`text-stat-label-${index}`}>
                {stat.label}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

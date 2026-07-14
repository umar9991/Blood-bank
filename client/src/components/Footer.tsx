import { Link } from "wouter";
import { Droplet, Heart, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary">
                <Droplet className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-heading text-xl font-bold" data-testid="text-footer-brand">
                BloodLink
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Connecting blood donors with those in need. Every drop counts, every donor matters.
            </p>
            {/* <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="h-4 w-4 text-primary" />
              <span>Saving lives since 2024</span>
            </div> */}
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-home">
                Home
              </Link>
              <Link href="/register" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-register">
                Become a Donor
              </Link>
              <Link href="/search" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-search">
                Find Donors
              </Link>
              <Link href="/emergency" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-emergency">
                Emergency Request
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-foreground">Blood Types</h3>
            <div className="grid grid-cols-4 gap-2">
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((type) => (
                <div
                  key={type}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary text-xs font-bold"
                  data-testid={`badge-blood-type-${type.replace("+", "pos").replace("-", "neg")}`}
                >
                  {type}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-foreground">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span>03338051344-BLOODLINK</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span>umar.appdev@gmail.com</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Plot 45, Medical Center Road, G-8 Markaz, Islamabad 44000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © {new Date().getFullYear()} BloodLink. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground transition-colors" data-testid="link-footer-about">
              About Us
            </Link>
            <span className="text-border">|</span>
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <span className="text-border">|</span>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

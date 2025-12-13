import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Droplet, Menu, X, Heart, Search, AlertTriangle, Users, Info } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Heart },
  { href: "/search", label: "Find Donors", icon: Search },
  { href: "/register", label: "Register", icon: Users },
  { href: "/emergency", label: "Emergency", icon: AlertTriangle },
  { href: "/about", label: "About", icon: Info },
];

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 md:h-18 items-center justify-between px-4 gap-4">
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary">
            <Droplet className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold text-foreground" data-testid="text-brand-name">
            BloodLink
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 flex-wrap">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  size="sm"
                  className={`gap-2 ${isActive ? "font-medium" : ""}`}
                  data-testid={`link-nav-${item.label.toLowerCase().replace(" ", "-")}`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2 flex-shrink-0">
          <Link href="/admin">
            <Button variant="outline" size="sm" data-testid="link-admin">
              Admin
            </Button>
          </Link>
          <Link href="/emergency">
            <Button 
              variant="default" 
              size="sm" 
              className="animate-pulse-emergency"
              data-testid="button-emergency-nav"
            >
              <AlertTriangle className="h-4 w-4 mr-1" />
              Emergency
            </Button>
          </Link>
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] sm:w-[320px]">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary">
                    <Droplet className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="font-heading text-lg font-bold">BloodLink</span>
                </div>
              </div>
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive = location === item.href;
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                      <Button
                        variant={isActive ? "secondary" : "ghost"}
                        className="w-full justify-start gap-3"
                        data-testid={`link-mobile-${item.label.toLowerCase().replace(" ", "-")}`}
                      >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                      </Button>
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-auto pt-8 flex flex-col gap-2">
                <Link href="/admin" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full" data-testid="link-mobile-admin">
                    Admin Dashboard
                  </Button>
                </Link>
                <Link href="/emergency" onClick={() => setIsOpen(false)}>
                  <Button variant="default" className="w-full animate-pulse-emergency" data-testid="button-mobile-emergency">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Emergency Request
                  </Button>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

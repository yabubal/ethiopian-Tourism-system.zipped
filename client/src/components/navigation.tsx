import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Mountain, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/destinations", label: "Destinations" },
    { href: "/tours", label: "Tours" },
    { href: "/#culture", label: "Culture" },
    { href: "/#contact", label: "Contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith("/#")) {
      // Handle anchor links
      const element = document.querySelector(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 bg-ethiopian-primary rounded-full flex items-center justify-center">
                <Mountain className="text-white" size={20} />
              </div>
              <div>
                <h1 className="font-playfair text-2xl font-bold text-ethiopian-text">
                  Discover Ethiopia
                </h1>
                <p className="text-xs text-ethiopian-brown">Land of Origins</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-ethiopian-text hover:text-ethiopian-primary transition-colors font-medium ${
                  location === item.href ? "text-ethiopian-primary" : ""
                }`}
                onClick={() => handleNavClick(item.href)}
                data-testid={`link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Button
              className="hidden md:block bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90"
              data-testid="button-book-now"
            >
              Book Now
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4" data-testid="mobile-menu">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-ethiopian-text hover:text-ethiopian-primary transition-colors font-medium px-4 py-2"
                  onClick={() => handleNavClick(item.href)}
                  data-testid={`mobile-link-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                className="mx-4 bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90"
                data-testid="mobile-button-book-now"
              >
                Book Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

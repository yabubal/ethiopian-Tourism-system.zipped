import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Mountain, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { href: "/destinations", label: "Destinations" },
    { href: "/tours", label: "Tour Packages" },
    { href: "/#culture", label: "Culture & Heritage" },
    { href: "/#contact", label: "Contact Us" },
    { href: "#", label: "About Ethiopia" },
    { href: "#", label: "Travel Blog" },
  ];

  const travelServices = [
    "Custom Tours",
    "Group Travel",
    "Hotel Booking",
    "Airport Transfer",
    "Travel Insurance",
    "Visa Assistance",
  ];

  return (
    <footer className="bg-ethiopian-text text-white py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6" data-testid="footer-logo">
              <div className="w-10 h-10 bg-ethiopian-primary rounded-full flex items-center justify-center">
                <Mountain className="text-white" size={20} />
              </div>
              <div>
                <h3 className="font-playfair text-2xl font-bold">Discover Ethiopia</h3>
                <p className="text-gray-300 text-sm">Land of Origins</p>
              </div>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted partner in exploring Ethiopia's incredible heritage, culture, and natural wonders. 
              We create authentic experiences that connect you with the heart of this ancient land.
            </p>
            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 bg-gray-700 rounded-full text-gray-300 hover:bg-ethiopian-primary hover:text-white"
                data-testid="footer-facebook"
              >
                <Facebook size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 bg-gray-700 rounded-full text-gray-300 hover:bg-ethiopian-primary hover:text-white"
                data-testid="footer-instagram"
              >
                <Instagram size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 bg-gray-700 rounded-full text-gray-300 hover:bg-ethiopian-primary hover:text-white"
                data-testid="footer-twitter"
              >
                <Twitter size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 bg-gray-700 rounded-full text-gray-300 hover:bg-ethiopian-primary hover:text-white"
                data-testid="footer-youtube"
              >
                <Youtube size={16} />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-playfair text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-ethiopian-gold transition-colors"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-playfair text-lg font-semibold mb-6">Travel Services</h4>
            <ul className="space-y-3">
              {travelServices.map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-ethiopian-gold transition-colors"
                    data-testid={`footer-service-${service.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm mb-4 md:mb-0">
            © 2024 Discover Ethiopia. All rights reserved. | Licensed Tour Operator
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-300 hover:text-ethiopian-gold transition-colors" data-testid="footer-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-300 hover:text-ethiopian-gold transition-colors" data-testid="footer-terms">
              Terms of Service
            </a>
            <a href="#" className="text-gray-300 hover:text-ethiopian-gold transition-colors" data-testid="footer-cookies">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

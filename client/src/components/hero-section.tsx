import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setLocation(`/destinations?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <section className="relative" data-testid="hero-section">
      <div
        className="h-screen bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: `linear-gradient(rgba(47, 27, 20, 0.4), rgba(47, 27, 20, 0.4)), url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
              Experience the{" "}
              <span className="text-ethiopian-gold">Cradle of Humanity</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light">
              Discover Ethiopia's ancient wonders, vibrant cultures, and breathtaking landscapes
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-full p-2 max-w-2xl mx-auto flex items-center shadow-2xl">
              <div className="flex-1 flex items-center px-4">
                <MapPin className="text-ethiopian-primary mr-3" size={20} />
                <Input
                  type="text"
                  placeholder="Where do you want to explore?"
                  className="flex-1 border-none text-ethiopian-text text-lg focus-visible:ring-0 focus-visible:ring-offset-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  data-testid="input-search"
                />
              </div>
              <Button
                className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90 rounded-full px-8"
                onClick={handleSearch}
                data-testid="button-explore"
              >
                <Search className="mr-2" size={16} />
                Explore
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

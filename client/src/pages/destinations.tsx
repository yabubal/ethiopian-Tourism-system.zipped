import { useQuery } from "@tanstack/react-query";
import { useLocation, useRoute } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import Chatbot from "@/components/chatbot";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Star, Search, MapPin, Clock, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import type { Destination } from "@shared/schema";

export default function Destinations() {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>([]);

  // Get search query from URL
  useEffect(() => {
    const params = new URLSearchParams(location.split("?")[1] || "");
    const urlSearch = params.get("search");
    if (urlSearch) {
      setSearchQuery(urlSearch);
    }
  }, [location]);

  const { data: destinations, isLoading } = useQuery<Destination[]>({
    queryKey: ["/api/destinations"],
  });

  const { data: searchResults } = useQuery<Destination[]>({
    queryKey: ["/api/destinations/search", searchQuery],
    enabled: !!searchQuery.trim(),
  });

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredDestinations(searchResults || []);
    } else {
      setFilteredDestinations(destinations || []);
    }
  }, [destinations, searchResults, searchQuery]);

  const handleSearch = () => {
    // Search will be automatically triggered by the query
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-ethiopian-cream">
        <Navigation />
        <div className="pt-20 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-2xl h-96" />
              ))}
            </div>
          </div>
        </div>
        <Footer />
        <Chatbot />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ethiopian-cream" data-testid="destinations-page">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-ethiopian-text text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair text-5xl font-bold mb-6">
            Explore Ethiopia's <span className="text-ethiopian-gold">Amazing Destinations</span>
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            From ancient UNESCO World Heritage sites to breathtaking natural wonders, discover the places that make Ethiopia extraordinary
          </p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-full p-2 max-w-2xl mx-auto flex items-center shadow-2xl">
            <div className="flex-1 flex items-center px-4">
              <Search className="text-ethiopian-primary mr-3" size={20} />
              <Input
                type="text"
                placeholder="Search destinations..."
                className="flex-1 border-none text-ethiopian-text text-lg focus-visible:ring-0 focus-visible:ring-offset-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                data-testid="input-search-destinations"
              />
            </div>
            <Button
              className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90 rounded-full px-8"
              onClick={handleSearch}
              data-testid="button-search-destinations"
            >
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {searchQuery && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-ethiopian-text mb-2">
                {filteredDestinations.length > 0 
                  ? `Found ${filteredDestinations.length} destinations for "${searchQuery}"`
                  : `No destinations found for "${searchQuery}"`
                }
              </h2>
              {filteredDestinations.length === 0 && (
                <p className="text-ethiopian-brown">
                  Try searching for places like "Lalibela", "Simien Mountains", or "Danakil Depression"
                </p>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((destination) => (
              <Card
                key={destination.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all group cursor-pointer"
                data-testid={`destination-card-${destination.id}`}
              >
                <Link href={`/destinations/${destination.id}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={destination.imageUrl}
                      alt={destination.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge
                        className={`text-white text-sm font-medium ${
                          destination.category === "UNESCO Site"
                            ? "bg-ethiopian-gold"
                            : destination.category === "National Park"
                            ? "bg-ethiopian-green"
                            : destination.category === "Adventure"
                            ? "bg-red-500"
                            : destination.category === "Historical"
                            ? "bg-ethiopian-brown"
                            : destination.category === "Cultural"
                            ? "bg-ethiopian-gold"
                            : "bg-blue-500"
                        }`}
                      >
                        {destination.category}
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <div className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                        {destination.difficulty}
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-playfair text-2xl font-semibold text-ethiopian-text mb-2">
                      {destination.name}
                    </h3>
                    <div className="flex items-center text-ethiopian-brown text-sm mb-3">
                      <MapPin size={14} className="mr-1" />
                      <span>{destination.location}</span>
                    </div>
                    <p className="text-ethiopian-brown mb-4 line-clamp-2">{destination.shortDescription}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <Star className="text-ethiopian-gold mr-1" size={16} fill="currentColor" />
                        <span className="text-ethiopian-text font-medium">{destination.rating}</span>
                        <span className="text-ethiopian-brown text-sm ml-1">
                          ({destination.reviewCount.toLocaleString()})
                        </span>
                      </div>
                      <div className="flex items-center text-ethiopian-brown text-sm">
                        <Clock size={14} className="mr-1" />
                        <span>{destination.duration}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-ethiopian-primary">
                          From ${destination.priceFrom}
                        </p>
                        <p className="text-ethiopian-brown text-sm">per person</p>
                      </div>
                      <div className="flex items-center text-ethiopian-green text-sm">
                        <TrendingUp size={14} className="mr-1" />
                        <span>Best time: {destination.bestTimeToVisit}</span>
                      </div>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>

          {filteredDestinations.length === 0 && !searchQuery && (
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-ethiopian-text mb-4">No destinations available</h3>
              <p className="text-ethiopian-brown">Please check back later for amazing Ethiopian destinations.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
}

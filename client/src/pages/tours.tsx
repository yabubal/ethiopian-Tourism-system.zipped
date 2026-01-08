import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import Chatbot from "@/components/chatbot";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star, Calendar, Users, MapPin, Heart, Filter, Search, Clock, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";
import type { TourPackage } from "@shared/schema";

export default function Tours() {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    duration: "",
    budget: "",
    category: "",
  });

  // Get search query from URL
  useEffect(() => {
    const params = new URLSearchParams(location.split("?")[1] || "");
    const urlSearch = params.get("search");
    if (urlSearch) {
      setSearchQuery(urlSearch);
    }
  }, [location]);

  const { data: tourPackages, isLoading } = useQuery<TourPackage[]>({
    queryKey: ["/api/tour-packages", filters.category, filters.duration, filters.budget],
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const filteredPackages = tourPackages?.filter(pkg => 
    !searchQuery.trim() || 
    pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pkg.destinations.some(dest => dest.toLowerCase().includes(searchQuery.toLowerCase()))
  ) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-ethiopian-cream">
        <Navigation />
        <div className="pt-20 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[...Array(6)].map((_, i) => (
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
    <div className="min-h-screen bg-ethiopian-cream" data-testid="tours-page">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-ethiopian-text text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair text-5xl font-bold mb-6">
            Ethiopian <span className="text-ethiopian-gold">Tour Packages</span>
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Expertly crafted journeys that showcase the best of Ethiopia's heritage, culture, and natural beauty
          </p>
          
          {/* Search Bar */}
          <div className="bg-white rounded-full p-2 max-w-2xl mx-auto flex items-center shadow-2xl">
            <div className="flex-1 flex items-center px-4">
              <Search className="text-ethiopian-primary mr-3" size={20} />
              <Input
                type="text"
                placeholder="Search tour packages..."
                className="flex-1 border-none text-ethiopian-text text-lg focus-visible:ring-0 focus-visible:ring-offset-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-tours"
              />
            </div>
            <Button
              className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90 rounded-full px-8"
              data-testid="button-search-tours"
            >
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-6 shadow-lg" data-testid="tour-filters">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              <div>
                <label className="block text-ethiopian-text font-medium mb-2">Duration</label>
                <Select value={filters.duration} onValueChange={(value) => handleFilterChange("duration", value)}>
                  <SelectTrigger data-testid="select-duration">
                    <SelectValue placeholder="Any Duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any Duration</SelectItem>
                    <SelectItem value="1-3 Days">1-3 Days</SelectItem>
                    <SelectItem value="4-7 Days">4-7 Days</SelectItem>
                    <SelectItem value="8-14 Days">8-14 Days</SelectItem>
                    <SelectItem value="15+ Days">15+ Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-ethiopian-text font-medium mb-2">Budget</label>
                <Select value={filters.budget} onValueChange={(value) => handleFilterChange("budget", value)}>
                  <SelectTrigger data-testid="select-budget">
                    <SelectValue placeholder="Any Budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any Budget</SelectItem>
                    <SelectItem value="Under $500">Under $500</SelectItem>
                    <SelectItem value="$500 - $1000">$500 - $1000</SelectItem>
                    <SelectItem value="$1000 - $2000">$1000 - $2000</SelectItem>
                    <SelectItem value="$2000+">$2000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-ethiopian-text font-medium mb-2">Category</label>
                <Select value={filters.category} onValueChange={(value) => handleFilterChange("category", value)}>
                  <SelectTrigger data-testid="select-category">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Categories</SelectItem>
                    <SelectItem value="Cultural Heritage">Cultural Heritage</SelectItem>
                    <SelectItem value="Adventure">Adventure</SelectItem>
                    <SelectItem value="Nature & Wildlife">Nature & Wildlife</SelectItem>
                    <SelectItem value="Cultural Immersion">Cultural Immersion</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Button className="w-full bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90" data-testid="button-filter-tours">
                  <Filter className="mr-2" size={16} />
                  Apply Filters
                </Button>
              </div>
            </div>
            
            {/* Active Filters Display */}
            {(filters.duration || filters.budget || filters.category || searchQuery) && (
              <div className="mt-4 pt-4 border-t">
                <div className="flex flex-wrap gap-2">
                  <span className="text-sm text-ethiopian-text font-medium">Active filters:</span>
                  {searchQuery && (
                    <Badge variant="secondary" className="bg-ethiopian-cream text-ethiopian-primary">
                      Search: "{searchQuery}"
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2 h-auto p-0 text-ethiopian-primary hover:bg-transparent"
                        onClick={() => setSearchQuery("")}
                      >
                        ×
                      </Button>
                    </Badge>
                  )}
                  {filters.duration && (
                    <Badge variant="secondary" className="bg-ethiopian-cream text-ethiopian-primary">
                      Duration: {filters.duration}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2 h-auto p-0 text-ethiopian-primary hover:bg-transparent"
                        onClick={() => handleFilterChange("duration", "")}
                      >
                        ×
                      </Button>
                    </Badge>
                  )}
                  {filters.budget && (
                    <Badge variant="secondary" className="bg-ethiopian-cream text-ethiopian-primary">
                      Budget: {filters.budget}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2 h-auto p-0 text-ethiopian-primary hover:bg-transparent"
                        onClick={() => handleFilterChange("budget", "")}
                      >
                        ×
                      </Button>
                    </Badge>
                  )}
                  {filters.category && (
                    <Badge variant="secondary" className="bg-ethiopian-cream text-ethiopian-primary">
                      Category: {filters.category}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2 h-auto p-0 text-ethiopian-primary hover:bg-transparent"
                        onClick={() => handleFilterChange("category", "")}
                      >
                        ×
                      </Button>
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-ethiopian-primary hover:bg-ethiopian-cream"
                    onClick={() => {
                      setFilters({ duration: "", budget: "", category: "" });
                      setSearchQuery("");
                    }}
                    data-testid="button-clear-filters"
                  >
                    Clear all
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-ethiopian-text mb-2">
              {filteredPackages.length > 0 
                ? `${filteredPackages.length} Tour Package${filteredPackages.length !== 1 ? 's' : ''} Found`
                : "No tour packages found"
              }
            </h2>
            {filteredPackages.length === 0 && (searchQuery || filters.duration || filters.budget || filters.category) && (
              <p className="text-ethiopian-brown">
                Try adjusting your search criteria or browse all available packages
              </p>
            )}
          </div>

          {/* Tour Package Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredPackages.map((tourPackage) => (
              <Card
                key={tourPackage.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
                data-testid={`tour-card-${tourPackage.id}`}
              >
                <div className="relative">
                  <img
                    src={tourPackage.imageUrl}
                    alt={tourPackage.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {tourPackage.isBestSeller && (
                      <Badge className="bg-ethiopian-gold text-white text-sm font-medium">
                        Best Seller
                      </Badge>
                    )}
                    <Badge
                      className={`text-sm font-medium ${
                        tourPackage.category === "Cultural Heritage"
                          ? "bg-ethiopian-cream text-ethiopian-primary"
                          : tourPackage.category === "Adventure"
                          ? "bg-red-50 text-red-600"
                          : tourPackage.category === "Cultural Immersion"
                          ? "bg-purple-50 text-purple-600"
                          : "bg-green-50 text-green-600"
                      }`}
                    >
                      {tourPackage.category}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
                      data-testid={`button-favorite-${tourPackage.id}`}
                    >
                      <Heart size={16} />
                    </Button>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <div className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                      {tourPackage.difficultyLevel}
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Star className="text-ethiopian-gold mr-1" size={16} fill="currentColor" />
                      <span className="font-medium">{tourPackage.rating}</span>
                      <span className="text-gray-500 text-sm ml-1">
                        ({tourPackage.reviewCount} reviews)
                      </span>
                    </div>
                    <div className="flex items-center text-ethiopian-brown text-sm">
                      <TrendingUp size={14} className="mr-1" />
                      <span>Popular</span>
                    </div>
                  </div>
                  <h3 className="font-playfair text-2xl font-semibold text-ethiopian-text mb-3">
                    {tourPackage.title}
                  </h3>
                  <p className="text-ethiopian-brown mb-4 line-clamp-2">{tourPackage.shortDescription}</p>

                  {/* Tour Details */}
                  <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-ethiopian-brown">
                    <div className="flex items-center">
                      <Calendar className="mr-2" size={16} />
                      <span>{tourPackage.duration} Days</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="mr-2" size={16} />
                      <span>Max {tourPackage.maxPeople}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="mr-2" size={16} />
                      <span>{tourPackage.destinations.length} Cities</span>
                    </div>
                  </div>

                  {/* Destinations */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-ethiopian-text mb-2">Destinations:</h4>
                    <div className="flex flex-wrap gap-1">
                      {tourPackage.destinations.slice(0, 3).map((destination, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {destination}
                        </Badge>
                      ))}
                      {tourPackage.destinations.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{tourPackage.destinations.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-ethiopian-text mb-2">Highlights:</h4>
                    <ul className="text-sm text-ethiopian-brown space-y-1">
                      {tourPackage.highlights.slice(0, 2).map((highlight, index) => (
                        <li key={index} className="flex items-center">
                          <div className="w-1.5 h-1.5 bg-ethiopian-primary rounded-full mr-2"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-ethiopian-primary">
                        ${tourPackage.price.toLocaleString()}
                      </p>
                      <p className="text-ethiopian-brown text-sm">per person</p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        className="border-ethiopian-primary text-ethiopian-primary hover:bg-ethiopian-primary hover:text-white"
                        data-testid={`button-details-${tourPackage.id}`}
                      >
                        View Details
                      </Button>
                      <Button 
                        className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90"
                        data-testid={`button-book-${tourPackage.id}`}
                      >
                        Book Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredPackages.length === 0 && !searchQuery && !filters.duration && !filters.budget && !filters.category && (
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-ethiopian-text mb-4">No tour packages available</h3>
              <p className="text-ethiopian-brown mb-6">Please check back later for amazing Ethiopian tour packages.</p>
              <Button 
                className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90"
                onClick={() => window.location.href = "/#contact"}
                data-testid="button-contact-custom-tour"
              >
                Request Custom Tour
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star, Calendar, Users, MapPin, Heart, Filter, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { TourPackage } from "@shared/schema";

export default function TourPackages() {
  const [filters, setFilters] = useState({
    duration: "",
    budget: "",
    category: "",
  });

  const { data: tourPackages, isLoading } = useQuery<TourPackage[]>({
    queryKey: ["/api/tour-packages", filters.category, filters.duration, filters.budget],
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  if (isLoading) {
    return (
      <section id="tours" className="py-16 bg-ethiopian-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-ethiopian-text mb-4">
              Curated Tour Packages
            </h2>
            <p className="text-lg text-ethiopian-brown max-w-2xl mx-auto">
              Expertly crafted journeys that showcase the best of Ethiopia's heritage and natural beauty
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-200 animate-pulse rounded-2xl h-96" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="tours" className="py-16 bg-ethiopian-cream" data-testid="tour-packages">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-ethiopian-text mb-4">
            Curated Tour Packages
          </h2>
          <p className="text-lg text-ethiopian-brown max-w-2xl mx-auto">
            Expertly crafted journeys that showcase the best of Ethiopia's heritage and natural beauty
          </p>
        </div>

        {/* Filter Bar */}
        <Card className="p-6 shadow-lg mb-8" data-testid="tour-filters">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-ethiopian-text font-medium mb-2">Duration</label>
              <Select value={filters.duration} onValueChange={(value) => handleFilterChange("duration", value)}>
                <SelectTrigger data-testid="select-duration">
                  <SelectValue placeholder="Any Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any Duration</SelectItem>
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
                  <SelectItem value="any">Any Budget</SelectItem>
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
                  <SelectItem value="any">All Categories</SelectItem>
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
                Filter Tours
              </Button>
            </div>
          </div>
        </Card>

        {/* Tour Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {tourPackages?.map((tourPackage) => (
            <Card
              key={tourPackage.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
              data-testid={`card-tour-${tourPackage.id}`}
            >
              <div className="relative">
                <img
                  src={tourPackage.imageUrl}
                  alt={tourPackage.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4">
                  {tourPackage.isBestSeller && (
                    <Badge className="bg-ethiopian-gold text-white text-sm font-medium">
                      Best Seller
                    </Badge>
                  )}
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
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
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
                  <div className="flex items-center">
                    <Star className="text-ethiopian-gold mr-1" size={16} fill="currentColor" />
                    <span className="font-medium">{tourPackage.rating}</span>
                    <span className="text-gray-500 text-sm ml-1">
                      ({tourPackage.reviewCount})
                    </span>
                  </div>
                </div>
                <h3 className="font-playfair text-2xl font-semibold text-ethiopian-text mb-3">
                  {tourPackage.title}
                </h3>
                <p className="text-ethiopian-brown mb-4">{tourPackage.shortDescription}</p>

                <div className="flex items-center space-x-4 mb-4 text-sm text-ethiopian-brown">
                  <div className="flex items-center">
                    <Calendar className="mr-2" size={16} />
                    <span>{tourPackage.duration} Days</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="mr-2" size={16} />
                    <span>Max {tourPackage.maxPeople} people</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="mr-2" size={16} />
                    <span>{tourPackage.destinations.length} Cities</span>
                  </div>
                </div>

                <div className="border-t pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-ethiopian-primary">
                      ${tourPackage.price.toLocaleString()}
                    </p>
                    <p className="text-ethiopian-brown text-sm">per person</p>
                  </div>
                  <Button className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90" data-testid={`button-view-details-${tourPackage.id}`}>
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="border-2 border-ethiopian-primary text-ethiopian-primary hover:bg-ethiopian-primary hover:text-white"
            data-testid="button-load-more-tours"
          >
            Load More Tours
            <ArrowRight className="ml-2" size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}

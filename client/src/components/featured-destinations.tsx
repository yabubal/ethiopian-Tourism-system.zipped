import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import type { Destination } from "@shared/schema";

export default function FeaturedDestinations() {
  const { data: destinations, isLoading } = useQuery<Destination[]>({
    queryKey: ["/api/destinations"],
  });

  if (isLoading) {
    return (
      <section id="destinations" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-ethiopian-text mb-4">
              Featured Destinations
            </h2>
            <p className="text-lg text-ethiopian-brown max-w-2xl mx-auto">
              From ancient rock churches to stunning highlands, explore Ethiopia's most captivating destinations
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-200 animate-pulse rounded-2xl h-96" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const featuredDestinations = destinations?.slice(0, 6) || [];

  return (
    <section id="destinations" className="py-16 bg-white" data-testid="featured-destinations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-ethiopian-text mb-4">
            Featured Destinations
          </h2>
          <p className="text-lg text-ethiopian-brown max-w-2xl mx-auto">
            From ancient rock churches to stunning highlands, explore Ethiopia's most captivating destinations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredDestinations.map((destination) => (
            <Card
              key={destination.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all group cursor-pointer"
              data-testid={`card-destination-${destination.id}`}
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
                </div>
                <CardContent className="p-6">
                  <h3 className="font-playfair text-2xl font-semibold text-ethiopian-text mb-2">
                    {destination.name}
                  </h3>
                  <p className="text-ethiopian-brown mb-4">{destination.shortDescription}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="text-ethiopian-gold mr-1" size={16} fill="currentColor" />
                      <span className="text-ethiopian-text font-medium">{destination.rating}</span>
                      <span className="text-ethiopian-brown text-sm ml-1">
                        ({destination.reviewCount.toLocaleString()} reviews)
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-ethiopian-primary font-bold text-lg">
                        From ${destination.priceFrom}
                      </p>
                      <p className="text-ethiopian-brown text-sm">per person</p>
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/destinations">
            <Button className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90" data-testid="button-view-all-destinations">
              View All Destinations
              <ArrowRight className="ml-2" size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

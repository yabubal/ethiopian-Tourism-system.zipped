import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import Chatbot from "@/components/chatbot";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Clock, TrendingUp, Calendar, Users, ArrowLeft, Heart, Share2, Camera, Info, CheckCircle } from "lucide-react";
import type { Destination } from "@shared/schema";

export default function DestinationDetail() {
  const [match, params] = useRoute("/destinations/:id");
  const destinationId = params?.id;

  const { data: destination, isLoading, error } = useQuery<Destination>({
    queryKey: ["/api/destinations", destinationId],
    enabled: !!destinationId,
  });

  const { data: allDestinations } = useQuery<Destination[]>({
    queryKey: ["/api/destinations"],
  });

  if (!match || !destinationId) {
    return (
      <div className="min-h-screen bg-ethiopian-cream">
        <Navigation />
        <div className="pt-20 pb-16 text-center">
          <h1 className="text-2xl font-bold text-ethiopian-text">Invalid destination</h1>
          <Link href="/destinations">
            <Button className="mt-4 bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90">
              Back to Destinations
            </Button>
          </Link>
        </div>
        <Footer />
        <Chatbot />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-ethiopian-cream">
        <Navigation />
        <div className="pt-20 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse">
              <div className="bg-gray-200 h-96 rounded-2xl mb-8"></div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-gray-200 h-8 rounded"></div>
                  <div className="bg-gray-200 h-24 rounded"></div>
                </div>
                <div className="bg-gray-200 h-64 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
        <Chatbot />
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="min-h-screen bg-ethiopian-cream">
        <Navigation />
        <div className="pt-20 pb-16 text-center">
          <h1 className="text-2xl font-bold text-ethiopian-text mb-4">Destination not found</h1>
          <p className="text-ethiopian-brown mb-6">The destination you're looking for doesn't exist or has been removed.</p>
          <Link href="/destinations">
            <Button className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90">
              Back to Destinations
            </Button>
          </Link>
        </div>
        <Footer />
        <Chatbot />
      </div>
    );
  }

  // Get related destinations (same category, excluding current)
  const relatedDestinations = allDestinations?.filter(
    dest => dest.id !== destination.id && dest.category === destination.category
  ).slice(0, 3) || [];

  return (
    <div className="min-h-screen bg-ethiopian-cream" data-testid="destination-detail-page">
      <Navigation />
      
      {/* Back Button */}
      <div className="pt-20 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/destinations">
            <Button 
              variant="ghost" 
              className="text-ethiopian-primary hover:bg-ethiopian-cream"
              data-testid="button-back-destinations"
            >
              <ArrowLeft className="mr-2" size={16} />
              Back to Destinations
            </Button>
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={destination.imageUrl}
              alt={destination.name}
              className="w-full h-96 md:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-start justify-between">
                <div>
                  <Badge
                    className={`mb-3 text-white text-sm font-medium ${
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
                  <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-2">
                    {destination.name}
                  </h1>
                  <div className="flex items-center text-white/90 text-lg">
                    <MapPin size={20} className="mr-2" />
                    <span>{destination.location}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
                    data-testid="button-favorite-destination"
                  >
                    <Heart size={20} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
                    data-testid="button-share-destination"
                  >
                    <Share2 size={20} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Star className="text-ethiopian-gold" size={20} fill="currentColor" />
                  </div>
                  <div className="text-2xl font-bold text-ethiopian-text">{destination.rating}</div>
                  <div className="text-sm text-ethiopian-brown">Rating</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Users className="text-ethiopian-primary" size={20} />
                  </div>
                  <div className="text-2xl font-bold text-ethiopian-text">{destination.reviewCount.toLocaleString()}</div>
                  <div className="text-sm text-ethiopian-brown">Reviews</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Clock className="text-ethiopian-green" size={20} />
                  </div>
                  <div className="text-2xl font-bold text-ethiopian-text">{destination.duration}</div>
                  <div className="text-sm text-ethiopian-brown">Duration</div>
                </Card>
                <Card className="p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <TrendingUp className="text-ethiopian-brown" size={20} />
                  </div>
                  <div className="text-2xl font-bold text-ethiopian-text">{destination.difficulty}</div>
                  <div className="text-sm text-ethiopian-brown">Difficulty</div>
                </Card>
              </div>

              {/* Description */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Info className="text-ethiopian-primary mr-2" size={20} />
                    <h2 className="font-playfair text-2xl font-semibold text-ethiopian-text">About This Destination</h2>
                  </div>
                  <p className="text-ethiopian-brown text-lg leading-relaxed mb-6">
                    {destination.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-ethiopian-text mb-3">Best Time to Visit</h3>
                      <div className="flex items-center text-ethiopian-brown">
                        <Calendar className="mr-2" size={16} />
                        <span>{destination.bestTimeToVisit}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-ethiopian-text mb-3">Recommended Duration</h3>
                      <div className="flex items-center text-ethiopian-brown">
                        <Clock className="mr-2" size={16} />
                        <span>{destination.duration}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <CheckCircle className="text-ethiopian-green mr-2" size={20} />
                    <h2 className="font-playfair text-2xl font-semibold text-ethiopian-text">What Makes It Special</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {destination.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-ethiopian-primary rounded-full mr-3"></div>
                        <span className="text-ethiopian-brown">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Photo Gallery Placeholder */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Camera className="text-ethiopian-primary mr-2" size={20} />
                    <h2 className="font-playfair text-2xl font-semibold text-ethiopian-text">Photo Gallery</h2>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[...Array(6)].map((_, index) => (
                      <div
                        key={index}
                        className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors"
                        data-testid={`gallery-placeholder-${index}`}
                      >
                        <Camera className="text-gray-400" size={24} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Booking */}
            <div className="space-y-6">
              {/* Booking Card */}
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-ethiopian-primary mb-1">
                      From ${destination.priceFrom}
                    </div>
                    <div className="text-ethiopian-brown">per person</div>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <Button 
                      className="w-full bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90"
                      size="lg"
                      data-testid="button-book-destination"
                    >
                      Book This Destination
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full border-ethiopian-primary text-ethiopian-primary hover:bg-ethiopian-primary hover:text-white"
                      data-testid="button-inquire-destination"
                    >
                      Send Inquiry
                    </Button>
                  </div>

                  <div className="border-t pt-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-ethiopian-brown">Free cancellation</span>
                      <CheckCircle className="text-ethiopian-green" size={16} />
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ethiopian-brown">Expert local guide</span>
                      <CheckCircle className="text-ethiopian-green" size={16} />
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ethiopian-brown">Small group tours</span>
                      <CheckCircle className="text-ethiopian-green" size={16} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-ethiopian-text mb-4">Need Help Planning?</h3>
                  <p className="text-ethiopian-brown text-sm mb-4">
                    Our travel experts are here to help you create the perfect Ethiopian adventure.
                  </p>
                  <div className="space-y-2 text-sm text-ethiopian-brown">
                    <div>📞 +251 11 123 4567</div>
                    <div>✉️ info@discoverethiopia.com</div>
                    <div>🕒 Mon-Fri: 8AM-6PM</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related Destinations */}
          {relatedDestinations.length > 0 && (
            <div className="mt-16">
              <h2 className="font-playfair text-3xl font-bold text-ethiopian-text mb-8">
                More {destination.category} Destinations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedDestinations.map((relatedDest) => (
                  <Card
                    key={relatedDest.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all group cursor-pointer"
                    data-testid={`related-destination-${relatedDest.id}`}
                  >
                    <Link href={`/destinations/${relatedDest.id}`}>
                      <div className="relative overflow-hidden">
                        <img
                          src={relatedDest.imageUrl}
                          alt={relatedDest.name}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-ethiopian-gold text-white text-sm">
                            {relatedDest.category}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-playfair text-xl font-semibold text-ethiopian-text mb-2">
                          {relatedDest.name}
                        </h3>
                        <p className="text-ethiopian-brown text-sm mb-3 line-clamp-2">
                          {relatedDest.shortDescription}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Star className="text-ethiopian-gold mr-1" size={14} fill="currentColor" />
                            <span className="text-sm font-medium">{relatedDest.rating}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-ethiopian-primary">From ${relatedDest.priceFrom}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Church, Languages, Calendar } from "lucide-react";

export default function CulturalSection() {
  return (
    <section id="culture" className="py-16 bg-white" data-testid="cultural-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-ethiopian-text mb-4">
            Experience Ethiopian Culture
          </h2>
          <p className="text-lg text-ethiopian-brown max-w-2xl mx-auto">
            Discover the rich tapestry of traditions, cuisine, and heritage that make Ethiopia unique
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Traditional Ethiopian coffee ceremony with cultural dress"
              className="rounded-2xl shadow-lg w-full h-96 object-cover"
            />
          </div>
          <div className="space-y-6">
            <h3 className="font-playfair text-3xl font-bold text-ethiopian-text">
              Coffee Culture & Traditions
            </h3>
            <p className="text-ethiopian-brown text-lg leading-relaxed">
              Ethiopia is the birthplace of coffee, and the traditional coffee ceremony is an integral part of Ethiopian culture. 
              Experience this ancient ritual that brings communities together and celebrates hospitality.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-ethiopian-cream p-4 rounded-xl">
                <h4 className="font-semibold text-ethiopian-text mb-2">Traditional Cuisine</h4>
                <p className="text-ethiopian-brown text-sm">Injera, berbere spices, and ancient recipes</p>
              </div>
              <div className="bg-ethiopian-cream p-4 rounded-xl">
                <h4 className="font-semibold text-ethiopian-text mb-2">Music & Dance</h4>
                <p className="text-ethiopian-brown text-sm">Traditional instruments and regional dances</p>
              </div>
            </div>
            <Button className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90" data-testid="button-learn-culture">
              Learn More About Culture
              <div className="ml-2">→</div>
            </Button>
          </div>
        </div>

        {/* Cultural Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center group" data-testid="cultural-highlight-christianity">
            <div className="w-20 h-20 bg-ethiopian-gold/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-ethiopian-gold/30 transition-all">
              <Church className="text-ethiopian-gold" size={32} />
            </div>
            <h4 className="font-playfair text-xl font-semibold text-ethiopian-text mb-2">
              Ancient Christianity
            </h4>
            <p className="text-ethiopian-brown">
              One of the oldest Christian nations with unique Orthodox traditions
            </p>
          </div>

          <div className="text-center group" data-testid="cultural-highlight-script">
            <div className="w-20 h-20 bg-ethiopian-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-ethiopian-primary/30 transition-all">
              <Languages className="text-ethiopian-primary" size={32} />
            </div>
            <h4 className="font-playfair text-xl font-semibold text-ethiopian-text mb-2">
              Ancient Script
            </h4>
            <p className="text-ethiopian-brown">
              Ge'ez script, one of the world's oldest writing systems
            </p>
          </div>

          <div className="text-center group" data-testid="cultural-highlight-calendar">
            <div className="w-20 h-20 bg-ethiopian-green/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-ethiopian-green/30 transition-all">
              <Calendar className="text-ethiopian-green" size={32} />
            </div>
            <h4 className="font-playfair text-xl font-semibold text-ethiopian-text mb-2">
              Unique Calendar
            </h4>
            <p className="text-ethiopian-brown">
              13 months calendar system that's 7-8 years behind the Gregorian
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

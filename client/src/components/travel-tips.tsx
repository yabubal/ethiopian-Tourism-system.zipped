import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { IdCard, Thermometer, Coins, Heart } from "lucide-react";

export default function TravelTips() {
  const tips = [
    {
      icon: IdCard,
      title: "Visa Requirements",
      description: "Most tourists can obtain a visa on arrival or apply for an e-visa online before traveling.",
      action: "Learn More →",
      color: "blue",
    },
    {
      icon: Thermometer,
      title: "Best Time to Visit",
      description: "October to March offers the best weather conditions for most regions of Ethiopia.",
      action: "View Climate Guide →",
      color: "green",
    },
    {
      icon: Coins,
      title: "Currency & Money",
      description: "Ethiopian Birr (ETB) is the local currency. Credit cards are limited; bring cash for most transactions.",
      action: "Financial Tips →",
      color: "gold",
    },
    {
      icon: Heart,
      title: "Health & Safety",
      description: "Vaccination recommendations and travel insurance are important for a safe journey.",
      action: "Health Guide →",
      color: "red",
    },
  ];

  const quickFacts = [
    { value: "3,000+", label: "Years of History" },
    { value: "80+", label: "Ethnic Groups" },
    { value: "9", label: "UNESCO Sites" },
    { value: "13", label: "Months Calendar" },
  ];

  return (
    <section className="py-16 bg-ethiopian-cream" data-testid="travel-tips">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-ethiopian-text mb-4">
            Travel Tips & Information
          </h2>
          <p className="text-lg text-ethiopian-brown max-w-2xl mx-auto">
            Essential information to help you plan your perfect Ethiopian adventure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {tips.map((tip, index) => (
            <Card
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all"
              data-testid={`tip-card-${index}`}
            >
              <CardContent className="p-6">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                    tip.color === "blue"
                      ? "bg-blue-100"
                      : tip.color === "green"
                      ? "bg-green-100"
                      : tip.color === "gold"
                      ? "bg-ethiopian-gold/20"
                      : "bg-red-100"
                  }`}
                >
                  <tip.icon
                    className={
                      tip.color === "blue"
                        ? "text-blue-600"
                        : tip.color === "green"
                        ? "text-green-600"
                        : tip.color === "gold"
                        ? "text-ethiopian-gold"
                        : "text-red-600"
                    }
                    size={24}
                  />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-ethiopian-text mb-3">
                  {tip.title}
                </h3>
                <p className="text-ethiopian-brown text-sm mb-4">{tip.description}</p>
                <Button
                  variant="link"
                  className="text-ethiopian-primary font-medium text-sm hover:underline p-0"
                  data-testid={`button-tip-${index}`}
                >
                  {tip.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Facts */}
        <Card className="bg-white rounded-2xl shadow-lg" data-testid="quick-facts">
          <CardContent className="p-8">
            <h3 className="font-playfair text-2xl font-bold text-ethiopian-text mb-6 text-center">
              Quick Facts About Ethiopia
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {quickFacts.map((fact, index) => (
                <div key={index} className="text-center" data-testid={`quick-fact-${index}`}>
                  <div className="text-2xl font-bold text-ethiopian-primary mb-1">
                    {fact.value}
                  </div>
                  <div className="text-ethiopian-brown text-sm">{fact.label}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

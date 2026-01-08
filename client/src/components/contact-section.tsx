import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { InsertInquiry } from "@shared/schema";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    travelDate: "",
    numberOfTravelers: 1,
    interests: [] as string[],
    specialRequests: "",
  });

  const inquiryMutation = useMutation({
    mutationFn: async (data: InsertInquiry) => {
      const response = await apiRequest("POST", "/api/inquiries", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Sent Successfully!",
        description: "Our travel experts will contact you within 24 hours.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        travelDate: "",
        numberOfTravelers: 1,
        interests: [],
        specialRequests: "",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send inquiry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    inquiryMutation.mutate(formData);
  };

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      interests: checked
        ? [...prev.interests, interest]
        : prev.interests.filter(i => i !== interest)
    }));
  };

  const interests = [
    "Historical Sites",
    "Adventure Trekking",
    "Cultural Immersion",
    "Wildlife Safari",
    "Photography",
    "Culinary Tours",
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Office",
      content: "Bole Road, Addis Ababa\nEthiopia, East Africa",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+251 11 123 4567\n+251 91 234 5678",
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "info@discoverethiopia.com\ntours@discoverethiopia.com",
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Mon - Fri: 8:00 AM - 6:00 PM\nSat: 9:00 AM - 4:00 PM",
    },
  ];

  return (
    <section id="contact" className="py-16 bg-white" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-ethiopian-text mb-4">
            Plan Your Ethiopian Journey
          </h2>
          <p className="text-lg text-ethiopian-brown max-w-2xl mx-auto">
            Ready to explore? Get in touch with our travel experts to create your perfect Ethiopian adventure
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-ethiopian-cream rounded-2xl" data-testid="contact-form">
            <CardContent className="p-8">
              <h3 className="font-playfair text-2xl font-semibold text-ethiopian-text mb-6">
                Get Custom Tour Quote
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-ethiopian-text font-medium">First Name</Label>
                    <Input
                      type="text"
                      placeholder="Your first name"
                      value={formData.firstName}
                      onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                      required
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <Label className="text-ethiopian-text font-medium">Last Name</Label>
                    <Input
                      type="text"
                      placeholder="Your last name"
                      value={formData.lastName}
                      onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                      required
                      data-testid="input-last-name"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-ethiopian-text font-medium">Email Address</Label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    required
                    data-testid="input-email"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-ethiopian-text font-medium">Travel Dates</Label>
                    <Input
                      type="date"
                      value={formData.travelDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, travelDate: e.target.value }))}
                      data-testid="input-travel-date"
                    />
                  </div>
                  <div>
                    <Label className="text-ethiopian-text font-medium">Number of Travelers</Label>
                    <Select
                      value={formData.numberOfTravelers.toString()}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, numberOfTravelers: parseInt(value) }))}
                    >
                      <SelectTrigger data-testid="select-travelers">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Person</SelectItem>
                        <SelectItem value="2">2 People</SelectItem>
                        <SelectItem value="3">3-5 People</SelectItem>
                        <SelectItem value="6">6-10 People</SelectItem>
                        <SelectItem value="10">10+ People</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label className="text-ethiopian-text font-medium mb-3 block">
                    Interests (Select all that apply)
                  </Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {interests.map((interest) => (
                      <div key={interest} className="flex items-center space-x-2">
                        <Checkbox
                          id={interest}
                          checked={formData.interests.includes(interest)}
                          onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                          data-testid={`checkbox-${interest.toLowerCase().replace(/\s+/g, '-')}`}
                        />
                        <Label htmlFor={interest} className="text-sm text-ethiopian-text">
                          {interest}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-ethiopian-text font-medium">Special Requests or Questions</Label>
                  <Textarea
                    rows={4}
                    placeholder="Tell us about your travel preferences, special occasions, accessibility needs, or any questions you have..."
                    value={formData.specialRequests}
                    onChange={(e) => setFormData(prev => ({ ...prev, specialRequests: e.target.value }))}
                    data-testid="textarea-special-requests"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={inquiryMutation.isPending}
                  className="w-full bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90"
                  data-testid="button-send-inquiry"
                >
                  {inquiryMutation.isPending ? "Sending..." : "Send Inquiry"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="font-playfair text-2xl font-semibold text-ethiopian-text mb-6">
                Get In Touch
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4" data-testid={`contact-info-${index}`}>
                    <div className="w-12 h-12 bg-ethiopian-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="text-ethiopian-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-ethiopian-text mb-1">{info.title}</h4>
                      <p className="text-ethiopian-brown whitespace-pre-line">{info.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media & Emergency Contact */}
            <Card className="bg-ethiopian-cream rounded-2xl" data-testid="social-emergency">
              <CardContent className="p-6">
                <h4 className="font-playfair text-xl font-semibold text-ethiopian-text mb-4">
                  Connect With Us
                </h4>
                <div className="flex space-x-4 mb-6">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 bg-ethiopian-primary rounded-full text-white hover:bg-ethiopian-primary/90"
                    data-testid="button-facebook"
                  >
                    <Facebook size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 bg-ethiopian-primary rounded-full text-white hover:bg-ethiopian-primary/90"
                    data-testid="button-instagram"
                  >
                    <Instagram size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 bg-ethiopian-primary rounded-full text-white hover:bg-ethiopian-primary/90"
                    data-testid="button-twitter"
                  >
                    <Twitter size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-10 h-10 bg-ethiopian-primary rounded-full text-white hover:bg-ethiopian-primary/90"
                    data-testid="button-youtube"
                  >
                    <Youtube size={16} />
                  </Button>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <h5 className="font-semibold text-ethiopian-text mb-2">24/7 Emergency Support</h5>
                  <p className="text-ethiopian-brown text-sm">+251 90 000 0000</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

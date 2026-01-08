import { type Destination, type TourPackage, type Inquiry, type ChatMessage, type InsertDestination, type InsertTourPackage, type InsertInquiry, type InsertChatMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Destinations
  getDestinations(): Promise<Destination[]>;
  getDestination(id: string): Promise<Destination | undefined>;
  searchDestinations(query: string): Promise<Destination[]>;
  
  // Tour Packages
  getTourPackages(): Promise<TourPackage[]>;
  getTourPackage(id: string): Promise<TourPackage | undefined>;
  filterTourPackages(filters: { category?: string; duration?: string; budget?: string }): Promise<TourPackage[]>;
  
  // Inquiries
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  getInquiries(): Promise<Inquiry[]>;
  
  // Chat Messages
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatHistory(sessionId: string): Promise<ChatMessage[]>;
}

export class MemStorage implements IStorage {
  private destinations: Map<string, Destination> = new Map();
  private tourPackages: Map<string, TourPackage> = new Map();
  private inquiries: Map<string, Inquiry> = new Map();
  private chatMessages: Map<string, ChatMessage> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with Ethiopian destinations
    const destinationsData: InsertDestination[] = [
      {
        name: "Lalibela",
        description: "Ancient rock-hewn churches carved from solid volcanic rock, representing a New Jerusalem. These 12th-century churches are still active places of worship and pilgrimage.",
        shortDescription: "Ancient rock-hewn churches carved from solid volcanic rock",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "UNESCO Site",
        rating: "4.9",
        reviewCount: 2340,
        priceFrom: 280,
        features: ["UNESCO World Heritage", "Religious Pilgrimage", "Ancient Architecture"],
        location: "Amhara Region, Northern Ethiopia",
        bestTimeToVisit: "October to March",
        difficulty: "Easy",
        duration: "2-3 days"
      },
      {
        name: "Simien Mountains",
        description: "Dramatic highlands with unique wildlife including Gelada baboons, Ethiopian wolves, and stunning mountain vistas. Africa's fourth highest mountain range.",
        shortDescription: "Dramatic highlands with unique wildlife and stunning views",
        imageUrl: "https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "National Park",
        rating: "4.8",
        reviewCount: 1890,
        priceFrom: 450,
        features: ["UNESCO World Heritage", "Endemic Wildlife", "Mountain Trekking"],
        location: "Amhara Region, Northern Ethiopia",
        bestTimeToVisit: "October to March",
        difficulty: "Challenging",
        duration: "3-7 days"
      },
      {
        name: "Danakil Depression",
        description: "One of the hottest and lowest places on Earth, featuring active volcanoes, salt lakes, and colorful mineral deposits. A geological wonder.",
        shortDescription: "One of the hottest and lowest places on Earth",
        imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Adventure",
        rating: "4.7",
        reviewCount: 756,
        priceFrom: 680,
        features: ["Active Volcanoes", "Salt Mining", "Extreme Environment"],
        location: "Afar Region, Northeastern Ethiopia",
        bestTimeToVisit: "November to February",
        difficulty: "Challenging",
        duration: "3-5 days"
      },
      {
        name: "Axum",
        description: "Ancient kingdom with towering obelisks and rich history. Home to the legendary Queen of Sheba and claimed resting place of the Ark of the Covenant.",
        shortDescription: "Ancient kingdom with towering obelisks and rich history",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Historical",
        rating: "4.6",
        reviewCount: 1234,
        priceFrom: 320,
        features: ["Ancient Obelisks", "Religious History", "Archaeological Sites"],
        location: "Tigray Region, Northern Ethiopia",
        bestTimeToVisit: "October to March",
        difficulty: "Easy",
        duration: "1-2 days"
      },
      {
        name: "Omo Valley",
        description: "Experience authentic tribal cultures and traditions among diverse ethnic groups. A living museum of human cultural diversity.",
        shortDescription: "Experience authentic tribal cultures and traditions",
        imageUrl: "https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Cultural",
        rating: "4.8",
        reviewCount: 987,
        priceFrom: 540,
        features: ["Tribal Cultures", "Photography", "Cultural Immersion"],
        location: "Southern Nations Region, Southern Ethiopia",
        bestTimeToVisit: "November to March",
        difficulty: "Moderate",
        duration: "4-7 days"
      },
      {
        name: "Blue Nile Falls",
        description: "Spectacular waterfalls known locally as 'Tis Issat' (Smoking Water). A breathtaking natural wonder near Lake Tana.",
        shortDescription: "Spectacular waterfalls known as 'Tis Issat'",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Nature",
        rating: "4.5",
        reviewCount: 1567,
        priceFrom: 180,
        features: ["Waterfalls", "Nature Photography", "Day Trip"],
        location: "Amhara Region, Northwestern Ethiopia",
        bestTimeToVisit: "September to November",
        difficulty: "Easy",
        duration: "1 day"
      }
    ];

    destinationsData.forEach(destination => {
      const id = randomUUID();
      this.destinations.set(id, { 
        ...destination, 
        id,
        reviewCount: destination.reviewCount || 0,
        features: destination.features || []
      });
    });

    // Initialize with tour packages
    const tourPackagesData: InsertTourPackage[] = [
      {
        title: "Historical Route of Ethiopia",
        description: "Explore Lalibela, Axum, and Gondar - the legendary historical triangle that tells the story of ancient Ethiopian civilizations. Visit rock-hewn churches, ancient obelisks, and medieval castles.",
        shortDescription: "Explore Lalibela, Axum, and Gondar - the legendary historical triangle",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        category: "Cultural Heritage",
        duration: 8,
        maxPeople: 12,
        price: 1280,
        rating: "4.9",
        reviewCount: 124,
        destinations: ["Lalibela", "Axum", "Gondar"],
        includes: ["Accommodation", "Meals", "Internal Flights", "Expert Guide"],
        highlights: ["Rock-hewn Churches", "Ancient Obelisks", "Medieval Castles"],
        isBestSeller: true,
        difficultyLevel: "Easy"
      },
      {
        title: "Simien Mountains Trek",
        description: "Challenge yourself with trekking in Africa's fourth highest mountain range, home to unique wildlife and breathtaking vistas. Encounter Gelada baboons and Ethiopian wolves.",
        shortDescription: "Challenge yourself with trekking in Africa's fourth highest mountain range",
        imageUrl: "https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        category: "Adventure",
        duration: 12,
        maxPeople: 8,
        price: 1850,
        rating: "4.8",
        reviewCount: 89,
        destinations: ["Simien Mountains", "Debark", "Sankaber"],
        includes: ["Camping Equipment", "Meals", "Guides", "Mule Support"],
        highlights: ["Mountain Trekking", "Endemic Wildlife", "Spectacular Views"],
        isBestSeller: false,
        difficultyLevel: "Challenging"
      },
      {
        title: "Omo Valley Cultural Experience",
        description: "Immerse yourself in the authentic cultures of Ethiopia's diverse tribal communities in the remote Omo Valley region. Experience traditional ceremonies and customs.",
        shortDescription: "Immerse yourself in the authentic cultures of Ethiopia's diverse tribal communities",
        imageUrl: "https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        category: "Cultural Immersion",
        duration: 10,
        maxPeople: 6,
        price: 2100,
        rating: "4.7",
        reviewCount: 67,
        destinations: ["Jinka", "Turmi", "Omorate"],
        includes: ["4WD Transportation", "Cultural Guide", "Accommodation", "Meals"],
        highlights: ["Tribal Cultures", "Traditional Ceremonies", "Photography"],
        isBestSeller: false,
        difficultyLevel: "Moderate"
      },
      {
        title: "Ethiopian Highlands Safari",
        description: "Discover unique endemic species including Gelada baboons, Ethiopian wolves, and diverse bird species in their natural habitats across Ethiopia's highlands.",
        shortDescription: "Discover unique endemic species including Gelada baboons and Ethiopian wolves",
        imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        category: "Nature & Wildlife",
        duration: 7,
        maxPeople: 10,
        price: 1650,
        rating: "4.8",
        reviewCount: 95,
        destinations: ["Simien Mountains", "Bale Mountains", "Awash National Park"],
        includes: ["4WD Safari Vehicle", "Professional Guide", "Accommodation", "Park Fees"],
        highlights: ["Endemic Wildlife", "Bird Watching", "Nature Photography"],
        isBestSeller: false,
        difficultyLevel: "Easy"
      }
    ];

    tourPackagesData.forEach(tourPackage => {
      const id = randomUUID();
      this.tourPackages.set(id, { 
        ...tourPackage, 
        id,
        destinations: tourPackage.destinations || [],
        includes: tourPackage.includes || [],
        highlights: tourPackage.highlights || [],
        isBestSeller: tourPackage.isBestSeller || false,
        reviewCount: tourPackage.reviewCount || 0
      });
    });
  }

  // Destinations
  async getDestinations(): Promise<Destination[]> {
    return Array.from(this.destinations.values());
  }

  async getDestination(id: string): Promise<Destination | undefined> {
    return this.destinations.get(id);
  }

  async searchDestinations(query: string): Promise<Destination[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.destinations.values()).filter(destination =>
      destination.name.toLowerCase().includes(lowercaseQuery) ||
      destination.description.toLowerCase().includes(lowercaseQuery) ||
      destination.category.toLowerCase().includes(lowercaseQuery)
    );
  }

  // Tour Packages
  async getTourPackages(): Promise<TourPackage[]> {
    return Array.from(this.tourPackages.values());
  }

  async getTourPackage(id: string): Promise<TourPackage | undefined> {
    return this.tourPackages.get(id);
  }

  async filterTourPackages(filters: { category?: string; duration?: string; budget?: string }): Promise<TourPackage[]> {
    let packages = Array.from(this.tourPackages.values());

    if (filters.category && filters.category !== "any" && filters.category !== "All Categories") {
      packages = packages.filter(pkg => pkg.category === filters.category);
    }

    if (filters.duration && filters.duration !== "any" && filters.duration !== "Any Duration") {
      packages = packages.filter(pkg => {
        switch (filters.duration) {
          case "1-3 Days": return pkg.duration <= 3;
          case "4-7 Days": return pkg.duration >= 4 && pkg.duration <= 7;
          case "8-14 Days": return pkg.duration >= 8 && pkg.duration <= 14;
          case "15+ Days": return pkg.duration >= 15;
          default: return true;
        }
      });
    }

    if (filters.budget && filters.budget !== "any" && filters.budget !== "Any Budget") {
      packages = packages.filter(pkg => {
        switch (filters.budget) {
          case "Under $500": return pkg.price < 500;
          case "$500 - $1000": return pkg.price >= 500 && pkg.price <= 1000;
          case "$1000 - $2000": return pkg.price >= 1000 && pkg.price <= 2000;
          case "$2000+": return pkg.price >= 2000;
          default: return true;
        }
      });
    }

    return packages;
  }

  // Inquiries
  async createInquiry(inquiry: InsertInquiry): Promise<Inquiry> {
    const id = randomUUID();
    const newInquiry: Inquiry = {
      ...inquiry,
      id,
      status: "pending",
      createdAt: new Date(),
      travelDate: inquiry.travelDate || null,
      interests: inquiry.interests || [],
      specialRequests: inquiry.specialRequests || null
    };
    this.inquiries.set(id, newInquiry);
    return newInquiry;
  }

  async getInquiries(): Promise<Inquiry[]> {
    return Array.from(this.inquiries.values());
  }

  // Chat Messages
  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const newMessage: ChatMessage = {
      ...message,
      id,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, newMessage);
    return newMessage;
  }

  async getChatHistory(sessionId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values()).filter(msg => msg.sessionId === sessionId);
  }
}

export const storage = new MemStorage();

import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema, insertChatMessageSchema } from "@shared/schema";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Destinations endpoints
  app.get("/api/destinations", async (req, res) => {
    try {
      const destinations = await storage.getDestinations();
      res.json(destinations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch destinations" });
    }
  });

  app.get("/api/destinations/:id", async (req, res) => {
    try {
      const destination = await storage.getDestination(req.params.id);
      if (!destination) {
        return res.status(404).json({ message: "Destination not found" });
      }
      res.json(destination);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch destination" });
    }
  });

  app.get("/api/destinations/search/:query", async (req, res) => {
    try {
      const destinations = await storage.searchDestinations(req.params.query);
      res.json(destinations);
    } catch (error) {
      res.status(500).json({ message: "Failed to search destinations" });
    }
  });

  // Tour packages endpoints
  app.get("/api/tour-packages", async (req, res) => {
    try {
      const { category, duration, budget } = req.query;
      const filters = {
        category: category as string,
        duration: duration as string,
        budget: budget as string,
      };
      
      const packages = await storage.filterTourPackages(filters);
      res.json(packages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tour packages" });
    }
  });

  app.get("/api/tour-packages/:id", async (req, res) => {
    try {
      const tourPackage = await storage.getTourPackage(req.params.id);
      if (!tourPackage) {
        return res.status(404).json({ message: "Tour package not found" });
      }
      res.json(tourPackage);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tour package" });
    }
  });

  // Inquiries endpoint
  app.post("/api/inquiries", async (req, res) => {
    try {
      const validatedData = insertInquirySchema.parse(req.body);
      const inquiry = await storage.createInquiry(validatedData);
      res.json(inquiry);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid inquiry data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create inquiry" });
    }
  });

  // Chat endpoint with OpenAI integration
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, sessionId } = req.body;
      
      if (!message || !sessionId) {
        return res.status(400).json({ message: "Message and sessionId are required" });
      }

      // Get chat history for context
      const chatHistory = await storage.getChatHistory(sessionId);
      
      // Prepare messages for OpenAI
      const messages = [
        {
          role: "system" as const,
          content: `You are a helpful Ethiopian tourism assistant. You help visitors plan their trips to Ethiopia, providing information about destinations, culture, travel tips, and tour packages. 

Key Ethiopian destinations include:
- Lalibela: Ancient rock-hewn churches (UNESCO site)
- Simien Mountains: Highlands with endemic wildlife 
- Danakil Depression: One of Earth's hottest places
- Axum: Ancient obelisks and historical sites
- Omo Valley: Diverse tribal cultures
- Blue Nile Falls: Spectacular waterfalls

Cultural highlights:
- Ethiopia is the birthplace of coffee
- Uses a 13-month calendar
- Home to ancient Christianity and Ge'ez script
- Over 80 ethnic groups with diverse traditions

Travel info:
- Best time: October to March for most regions
- Visa: Available on arrival or e-visa
- Currency: Ethiopian Birr (ETB)
- Official language: Amharic

Always be helpful, informative, and encourage visitors to explore Ethiopia's unique heritage. Keep responses concise but informative.`
        },
        ...chatHistory.slice(-5).map(chat => [
          { role: "user" as const, content: chat.message },
          { role: "assistant" as const, content: chat.response }
        ]).flat(),
        { role: "user" as const, content: message }
      ];

      // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages,
        max_tokens: 500,
        temperature: 0.7,
      });

      const response = completion.choices[0].message.content || "I'm sorry, I couldn't generate a response. Please try again.";

      // Save chat message to storage
      const chatMessage = await storage.createChatMessage({
        sessionId,
        message,
        response,
      });

      res.json({ response, messageId: chatMessage.id });
    } catch (error) {
      console.error("Chat API error:", error);
      res.status(500).json({ 
        message: "Failed to process chat message",
        response: "I'm experiencing technical difficulties. Please try again later or contact our support team for assistance with your Ethiopian travel questions."
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

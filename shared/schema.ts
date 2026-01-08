import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const destinations = pgTable("destinations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  shortDescription: text("short_description").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(), // UNESCO, National Park, Historical, etc.
  rating: decimal("rating", { precision: 2, scale: 1 }).notNull(),
  reviewCount: integer("review_count").notNull().default(0),
  priceFrom: integer("price_from").notNull(), // price in USD
  features: text("features").array().notNull().default([]),
  location: text("location").notNull(),
  bestTimeToVisit: text("best_time_to_visit").notNull(),
  difficulty: text("difficulty").notNull(), // Easy, Moderate, Challenging
  duration: text("duration").notNull(), // e.g., "1-2 days"
});

export const tourPackages = pgTable("tour_packages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  shortDescription: text("short_description").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(), // Cultural Heritage, Adventure, etc.
  duration: integer("duration").notNull(), // days
  maxPeople: integer("max_people").notNull(),
  price: integer("price").notNull(), // price in USD
  rating: decimal("rating", { precision: 2, scale: 1 }).notNull(),
  reviewCount: integer("review_count").notNull().default(0),
  destinations: text("destinations").array().notNull().default([]),
  includes: text("includes").array().notNull().default([]),
  highlights: text("highlights").array().notNull().default([]),
  isBestSeller: boolean("is_best_seller").notNull().default(false),
  difficultyLevel: text("difficulty_level").notNull(),
});

export const inquiries = pgTable("inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  travelDate: text("travel_date"),
  numberOfTravelers: integer("number_of_travelers").notNull(),
  interests: text("interests").array().notNull().default([]),
  specialRequests: text("special_requests"),
  status: text("status").notNull().default("pending"), // pending, contacted, completed
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: text("session_id").notNull(),
  message: text("message").notNull(),
  response: text("response").notNull(),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertDestinationSchema = createInsertSchema(destinations).omit({
  id: true,
});

export const insertTourPackageSchema = createInsertSchema(tourPackages).omit({
  id: true,
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({
  id: true,
  status: true,
  createdAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

export type Destination = typeof destinations.$inferSelect;
export type TourPackage = typeof tourPackages.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;
export type ChatMessage = typeof chatMessages.$inferSelect;

export type InsertDestination = z.infer<typeof insertDestinationSchema>;
export type InsertTourPackage = z.infer<typeof insertTourPackageSchema>;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;

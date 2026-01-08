# Overview

This is a full-stack tourism website focused on Ethiopian travel experiences. The application showcases destinations, tour packages, cultural information, and includes interactive features like a chatbot and contact forms. It's built as a modern web application with a React frontend and Express backend, designed to promote Ethiopian tourism and help travelers discover the country's rich heritage and natural beauty.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite for development and build tooling
- **Routing**: Wouter for client-side routing with pages for home, destinations, tours, and destination details
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom Ethiopian-themed color palette and design system
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API endpoints
- **Data Layer**: Drizzle ORM with PostgreSQL schema definitions
- **Storage Strategy**: In-memory storage implementation with interface for database migration
- **API Design**: RESTful endpoints for destinations, tour packages, inquiries, and chat functionality

## Component Structure
- **Layout Components**: Navigation, footer, and responsive design patterns
- **Feature Components**: Hero section, destination cards, tour package displays, cultural sections
- **Interactive Components**: Chatbot, contact forms, search functionality
- **UI Components**: Reusable design system components from Shadcn/ui

## Data Architecture
- **Schema Design**: Comprehensive database schema for destinations, tour packages, inquiries, and chat messages
- **Type Safety**: Shared TypeScript types between frontend and backend
- **Validation**: Zod schemas for runtime type checking and form validation
- **Query Optimization**: React Query for efficient data fetching and caching

# External Dependencies

## Database & ORM
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL database platform
- **Schema Management**: Drizzle Kit for migrations and schema management

## UI & Design
- **Radix UI**: Headless UI components for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide Icons**: Icon library for consistent visual elements
- **Google Fonts**: Inter, Playfair Display, and Geist Mono font families

## AI & Communication
- **OpenAI API**: GPT integration for intelligent chatbot responses
- **Natural Language Processing**: Context-aware travel assistance and recommendations

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Replit Integration
- **Replit Plugins**: Development banner and cartographer for enhanced Replit experience
- **Runtime Error Overlay**: Development-time error handling and debugging

## Form & Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Schema validation for type-safe data handling
- **Hookform Resolvers**: Integration between React Hook Form and Zod

## Utilities
- **date-fns**: Date manipulation and formatting
- **clsx & class-variance-authority**: Conditional CSS class handling
- **cmdk**: Command palette and search interface components
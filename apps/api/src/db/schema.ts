import { pgTable, serial, text, real, timestamp, jsonb, boolean, integer } from "drizzle-orm/pg-core";

// --- Better Auth Schema ---
export const user = pgTable("user", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    emailVerified: boolean("emailVerified").notNull(),
    image: text("image"),
    createdAt: timestamp("createdAt").notNull(),
    updatedAt: timestamp("updatedAt").notNull()
});

export const session = pgTable("session", {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expiresAt").notNull(),
    ipAddress: text("ipAddress"),
    userAgent: text("userAgent"),
    userId: text("userId").notNull().references(() => user.id)
});

export const account = pgTable("account", {
    id: text("id").primaryKey(),
    accountId: text("accountId").notNull(),
    providerId: text("providerId").notNull(),
    userId: text("userId").notNull().references(() => user.id),
    accessToken: text("accessToken"),
    refreshToken: text("refreshToken"),
    idToken: text("idToken"),
    expiresAt: timestamp("expiresAt"),
    password: text("password")
});

export const verification = pgTable("verification", {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expiresAt").notNull()
});

// --- Content Schema ---

export const culinarySpots = pgTable("culinary_spots", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    description: text("description").notNull(),
    rating: real("rating").default(0),
    location: text("location").notNull(),
    openingHours: text("opening_hours"),
    priceRange: text("price_range"),
    imageUrl: text("image_url"),
    imageAlt: text("image_alt"),
    tags: jsonb("tags").default([]),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow()
});

export const tourismSpots = pgTable("tourism_spots", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    description: text("description").notNull(),
    rating: real("rating").default(0),
    location: text("location").notNull(),
    openingHours: text("opening_hours"),
    ticketPrice: text("ticket_price"),
    category: text("category"), // e.g. 'Nature', 'Historical'
    imageUrl: text("image_url"),
    imageAlt: text("image_alt"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow()
});

export const cultureItems = pgTable("culture_items", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    description: text("description").notNull(),
    category: text("category"), // e.g. 'Dance', 'Craft'
    imageUrl: text("image_url"),
    imageAlt: text("image_alt"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow()
});

export const events = pgTable("events", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    description: text("description").notNull(),
    date: text("date"), // Storing as text for flexibility or timestamp if strict
    location: text("location"),
    organizer: text("organizer"),
    imageUrl: text("image_url"),
    imageAlt: text("image_alt"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow()
});

// --- Chat Schema ---

export const chatSessions = pgTable("chat_sessions", {
    id: text("id").primaryKey(), // UUID
    userId: text("user_id").references(() => user.id),
    title: text("title"),
    createdAt: timestamp("created_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
    id: serial("id").primaryKey(),
    sessionId: text("session_id").references(() => chatSessions.id).notNull(),
    sender: text("sender").notNull(), // 'user' or 'bot'
    content: text("content").notNull(),
    timestamp: timestamp("timestamp").defaultNow()
});

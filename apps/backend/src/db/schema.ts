import { sql } from 'drizzle-orm';
import { text, integer, sqliteTable } from 'drizzle-orm/sqlite-core';

// Define the BehaviorLog table
export const behaviorLogs = sqliteTable('behavior_logs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull(),
  title: text('title').notNull(),
  logType: text('log_type', { enum: ['Positive', 'Negative', 'Neutral', 'Goal', 'Event'] }).notNull(),
  mood: text('mood').notNull(),
  tags: text('tags', { mode: 'json' }).$type<string[]>().default(sql`'[]'`), 

  // Core Content Fields
  description: text('description').notNull(),
  reaction: text('reaction'),

  // Timestamp
  createdAt: text('created_at')
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});
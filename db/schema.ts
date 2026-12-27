import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
export const responses = sqliteTable('responses', {
  id: text('id').primaryKey(),
  method: text('method', {enum:['Cash','UPI']}).notNull(),
  total: integer('total'),
  usual: text('usual'),
  perceived: text('perceived'),
});

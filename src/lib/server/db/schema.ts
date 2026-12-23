import { boolean, index, integer, jsonb, pgEnum, pgTable, primaryKey, serial, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const postStatus = pgEnum('post_status', ['draft', 'published']);

export const posts = pgTable(
	'posts',
	{
		id: serial('id').primaryKey(),
		slug: text('slug').notNull().unique(),
		title: text('title').notNull(),
		brief: text('brief').notNull().default(''),
		content: text('content').notNull().default(''),
		coverImage: text('cover_image'),
		tags: text('tags').array().notNull().default([]),
		status: postStatus('status').notNull().default('draft'),
		publishedAt: timestamp('published_at', { withTimezone: true }),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
	},
	(table) => [index('posts_status_published_at_idx').on(table.status, table.publishedAt)]
);

const postId = () =>
	integer('post_id')
		.notNull()
		.references(() => posts.id, { onDelete: 'cascade' });
const createdAt = () => timestamp('created_at', { withTimezone: true }).notNull().defaultNow();

export const likes = pgTable(
	'likes',
	{
		postId: postId(),
		// random id kept in the visitor's cookie, one like per browser
		visitorId: uuid('visitor_id').notNull(),
		createdAt: createdAt()
	},
	(table) => [primaryKey({ columns: [table.postId, table.visitorId] })]
);

export const comments = pgTable(
	'comments',
	{
		id: serial('id').primaryKey(),
		postId: postId(),
		name: text('name').notNull(),
		body: text('body').notNull(),
		approved: boolean('approved').notNull().default(false),
		createdAt: createdAt()
	},
	(table) => [index('comments_post_id_idx').on(table.postId)]
);

export const users = pgTable('users', {
	id: serial('id').primaryKey(),
	username: text('username').notNull().unique(),
	passwordHash: text('password_hash').notNull(),
	createdAt: createdAt()
});

// sent through the contact form
export const messages = pgTable('messages', {
	id: serial('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull(),
	body: text('body').notNull(),
	read: boolean('read').notNull().default(false),
	createdAt: createdAt()
});

// Edited home page sections. A section without a row shows its default.
export const sections = pgTable('sections', {
	key: text('key').primaryKey(),
	position: integer('position'),
	visible: boolean('visible').notNull().default(true),
	content: jsonb('content')
});

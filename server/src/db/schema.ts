
import { serial, text, pgTable, timestamp, numeric, integer, boolean } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  password: text('password').notNull(),
  role: text('role').notNull(), // admin, teknisi, finance
  nama_lengkap: text('nama_lengkap').notNull(),
  kontak: text('kontak'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Packages table
export const packagesTable = pgTable('packages', {
  package_id: serial('package_id').primaryKey(),
  nama_paket: text('nama_paket').notNull(),
  harga: numeric('harga', { precision: 10, scale: 2 }).notNull(),
  kecepatan: text('kecepatan').notNull()
});

// Customers table
export const customersTable = pgTable('customers', {
  customer_id: serial('customer_id').primaryKey(),
  nama: text('nama').notNull(),
  alamat: text('alamat').notNull(),
  paket_id: integer('paket_id').notNull(),
  username_pppoe: text('username_pppoe').notNull().unique(),
  password_pppoe: text('password_pppoe').notNull(),
  ip_pool: text('ip_pool').notNull(),
  status: text('status').notNull(), // active, inactive, suspended
  foto_ktp: text('foto_ktp'), // File path to KTP photo
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Invoices table
export const invoicesTable = pgTable('invoices', {
  invoice_id: serial('invoice_id').primaryKey(),
  customer_id: integer('customer_id').notNull(),
  periode: text('periode').notNull(), // YYYY-MM format
  amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),
  due_date: timestamp('due_date').notNull(),
  status: text('status').notNull(), // pending, paid, overdue, cancelled
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Payments table
export const paymentsTable = pgTable('payments', {
  payment_id: serial('payment_id').primaryKey(),
  invoice_id: integer('invoice_id').notNull(),
  amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),
  tanggal_bayar: timestamp('tanggal_bayar').notNull(),
  metode: text('metode').notNull(), // cash, transfer, qris, other
  bukti: text('bukti'), // PDF file path
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Define relations
export const customersRelations = relations(customersTable, ({ one, many }) => ({
  package: one(packagesTable, {
    fields: [customersTable.paket_id],
    references: [packagesTable.package_id]
  }),
  invoices: many(invoicesTable)
}));

export const packagesRelations = relations(packagesTable, ({ many }) => ({
  customers: many(customersTable)
}));

export const invoicesRelations = relations(invoicesTable, ({ one, many }) => ({
  customer: one(customersTable, {
    fields: [invoicesTable.customer_id],
    references: [customersTable.customer_id]
  }),
  payments: many(paymentsTable)
}));

export const paymentsRelations = relations(paymentsTable, ({ one }) => ({
  invoice: one(invoicesTable, {
    fields: [paymentsTable.invoice_id],
    references: [invoicesTable.invoice_id]
  })
}));

// Export all tables for relation queries
export const tables = {
  users: usersTable,
  customers: customersTable,
  packages: packagesTable,
  invoices: invoicesTable,
  payments: paymentsTable
};

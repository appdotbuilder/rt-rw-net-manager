
import { z } from 'zod';

// User schemas
export const userRoleEnum = z.enum(['admin', 'teknisi', 'finance']);
export type UserRole = z.infer<typeof userRoleEnum>;

export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  password: z.string(),
  role: userRoleEnum,
  nama_lengkap: z.string(),
  kontak: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

export const createUserInputSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
  role: userRoleEnum,
  nama_lengkap: z.string().min(1),
  kontak: z.string().nullable()
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const updateUserInputSchema = z.object({
  id: z.number(),
  username: z.string().min(3).optional(),
  password: z.string().min(6).optional(),
  role: userRoleEnum.optional(),
  nama_lengkap: z.string().min(1).optional(),
  kontak: z.string().nullable().optional()
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

export const loginInputSchema = z.object({
  username: z.string(),
  password: z.string()
});

export type LoginInput = z.infer<typeof loginInputSchema>;

// Package schemas
export const packageSchema = z.object({
  package_id: z.number(),
  nama_paket: z.string(),
  harga: z.number(),
  kecepatan: z.string()
});

export type Package = z.infer<typeof packageSchema>;

export const createPackageInputSchema = z.object({
  nama_paket: z.string().min(1),
  harga: z.number().positive(),
  kecepatan: z.string().min(1)
});

export type CreatePackageInput = z.infer<typeof createPackageInputSchema>;

export const updatePackageInputSchema = z.object({
  package_id: z.number(),
  nama_paket: z.string().min(1).optional(),
  harga: z.number().positive().optional(),
  kecepatan: z.string().min(1).optional()
});

export type UpdatePackageInput = z.infer<typeof updatePackageInputSchema>;

// Customer schemas
export const customerStatusEnum = z.enum(['active', 'inactive', 'suspended']);
export type CustomerStatus = z.infer<typeof customerStatusEnum>;

export const customerSchema = z.object({
  customer_id: z.number(),
  nama: z.string(),
  alamat: z.string(),
  paket_id: z.number(),
  username_pppoe: z.string(),
  password_pppoe: z.string(),
  ip_pool: z.string(),
  status: customerStatusEnum,
  foto_ktp: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Customer = z.infer<typeof customerSchema>;

export const createCustomerInputSchema = z.object({
  nama: z.string().min(1),
  alamat: z.string().min(1),
  paket_id: z.number(),
  username_pppoe: z.string().optional(), // Will be auto-generated if not provided
  password_pppoe: z.string().optional(), // Will be auto-generated if not provided
  ip_pool: z.string(),
  status: customerStatusEnum.default('active'),
  foto_ktp: z.string().nullable()
});

export type CreateCustomerInput = z.infer<typeof createCustomerInputSchema>;

export const updateCustomerInputSchema = z.object({
  customer_id: z.number(),
  nama: z.string().min(1).optional(),
  alamat: z.string().min(1).optional(),
  paket_id: z.number().optional(),
  username_pppoe: z.string().optional(),
  password_pppoe: z.string().optional(),
  ip_pool: z.string().optional(),
  status: customerStatusEnum.optional(),
  foto_ktp: z.string().nullable().optional()
});

export type UpdateCustomerInput = z.infer<typeof updateCustomerInputSchema>;

// Invoice schemas
export const invoiceStatusEnum = z.enum(['pending', 'paid', 'overdue', 'cancelled']);
export type InvoiceStatus = z.infer<typeof invoiceStatusEnum>;

export const invoiceSchema = z.object({
  invoice_id: z.number(),
  customer_id: z.number(),
  periode: z.string(), // Format: YYYY-MM
  amount: z.number(),
  due_date: z.coerce.date(),
  status: invoiceStatusEnum,
  created_at: z.coerce.date()
});

export type Invoice = z.infer<typeof invoiceSchema>;

export const createInvoiceInputSchema = z.object({
  customer_id: z.number(),
  periode: z.string().regex(/^\d{4}-\d{2}$/), // YYYY-MM format
  amount: z.number().positive(),
  due_date: z.coerce.date(),
  status: invoiceStatusEnum.default('pending')
});

export type CreateInvoiceInput = z.infer<typeof createInvoiceInputSchema>;

export const updateInvoiceInputSchema = z.object({
  invoice_id: z.number(),
  status: invoiceStatusEnum.optional(),
  due_date: z.coerce.date().optional()
});

export type UpdateInvoiceInput = z.infer<typeof updateInvoiceInputSchema>;

// Payment schemas
export const paymentMethodEnum = z.enum(['cash', 'transfer', 'qris', 'other']);
export type PaymentMethod = z.infer<typeof paymentMethodEnum>;

export const paymentSchema = z.object({
  payment_id: z.number(),
  invoice_id: z.number(),
  amount: z.number(),
  tanggal_bayar: z.coerce.date(),
  metode: paymentMethodEnum,
  bukti: z.string().nullable(), // PDF file path
  created_at: z.coerce.date()
});

export type Payment = z.infer<typeof paymentSchema>;

export const createPaymentInputSchema = z.object({
  invoice_id: z.number(),
  amount: z.number().positive(),
  tanggal_bayar: z.coerce.date(),
  metode: paymentMethodEnum,
  bukti: z.string().nullable()
});

export type CreatePaymentInput = z.infer<typeof createPaymentInputSchema>;

// Dashboard schemas
export const dashboardStatsSchema = z.object({
  total_customers: z.number(),
  active_customers: z.number(),
  overdue_invoices: z.number(),
  online_customers: z.number(),
  total_revenue: z.number(),
  pending_payments: z.number()
});

export type DashboardStats = z.infer<typeof dashboardStatsSchema>;

// Mikrotik integration schemas
export const pppoeSecretSchema = z.object({
  name: z.string(),
  password: z.string(),
  service: z.string(),
  profile: z.string(),
  local_address: z.string(),
  remote_address: z.string(),
  disabled: z.boolean()
});

export type PppoeSecret = z.infer<typeof pppoeSecretSchema>;

export const activeSessionSchema = z.object({
  id: z.string(),
  name: z.string(),
  address: z.string(),
  uptime: z.string(),
  bytes_in: z.number(),
  bytes_out: z.number(),
  rate: z.string()
});

export type ActiveSession = z.infer<typeof activeSessionSchema>;

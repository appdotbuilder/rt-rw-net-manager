
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  loginInputSchema,
  createUserInputSchema,
  updateUserInputSchema,
  createPackageInputSchema,
  updatePackageInputSchema,
  createCustomerInputSchema,
  updateCustomerInputSchema,
  createInvoiceInputSchema,
  updateInvoiceInputSchema,
  createPaymentInputSchema
} from './schema';

// Import handlers
import { login, logout, validateToken } from './handlers/auth';
import { createUser, getUsers, getUserById, updateUser, deleteUser } from './handlers/users';
import { createPackage, getPackages, getPackageById, updatePackage, deletePackage } from './handlers/packages';
import { 
  createCustomer, 
  getCustomers, 
  getCustomerById, 
  updateCustomer, 
  deleteCustomer,
  activateCustomer,
  deactivateCustomer 
} from './handlers/customers';
import {
  createInvoice,
  getInvoices,
  getInvoiceById,
  getInvoicesByCustomer,
  updateInvoice,
  generateMonthlyInvoices,
  getOverdueInvoices
} from './handlers/invoices';
import {
  createPayment,
  getPayments,
  getPaymentsByInvoice,
  getPaymentsByCustomer,
  generatePaymentReceipt
} from './handlers/payments';
import {
  getDashboardStats,
  getCustomerGrowthChart,
  getRevenueChart,
  getOnlineCustomersChart
} from './handlers/dashboard';
import {
  syncPppoeSecrets,
  createPppoeSecret,
  updatePppoeSecret,
  deletePppoeSecret,
  enablePppoeSecret,
  disablePppoeSecret,
  getActiveSessions,
  getSessionByCustomer,
  disconnectSession
} from './handlers/mikrotik';
import {
  getBillingReport,
  getRevenueReport,
  getCustomerReport,
  exportReportToExcel,
  exportReportToPdf
} from './handlers/reports';
import {
  sendBillingReminder,
  sendBillingReminders,
  sendPaymentConfirmation,
  handlePaymentWebhook,
  sendOverdueNotice
} from './handlers/notifications';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Authentication routes
  login: publicProcedure
    .input(loginInputSchema)
    .mutation(({ input }) => login(input)),
  
  logout: publicProcedure
    .input(z.object({ token: z.string() }))
    .mutation(({ input }) => logout(input.token)),
  
  validateToken: publicProcedure
    .input(z.object({ token: z.string() }))
    .query(({ input }) => validateToken(input.token)),

  // User management routes
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),
  
  getUsers: publicProcedure
    .query(() => getUsers()),
  
  getUserById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getUserById(input.id)),
  
  updateUser: publicProcedure
    .input(updateUserInputSchema)
    .mutation(({ input }) => updateUser(input)),
  
  deleteUser: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(({ input }) => deleteUser(input.id)),

  // Package management routes
  createPackage: publicProcedure
    .input(createPackageInputSchema)
    .mutation(({ input }) => createPackage(input)),
  
  getPackages: publicProcedure
    .query(() => getPackages()),
  
  getPackageById: publicProcedure
    .input(z.object({ package_id: z.number() }))
    .query(({ input }) => getPackageById(input.package_id)),
  
  updatePackage: publicProcedure
    .input(updatePackageInputSchema)
    .mutation(({ input }) => updatePackage(input)),
  
  deletePackage: publicProcedure
    .input(z.object({ package_id: z.number() }))
    .mutation(({ input }) => deletePackage(input.package_id)),

  // Customer management routes
  createCustomer: publicProcedure
    .input(createCustomerInputSchema)
    .mutation(({ input }) => createCustomer(input)),
  
  getCustomers: publicProcedure
    .query(() => getCustomers()),
  
  getCustomerById: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .query(({ input }) => getCustomerById(input.customer_id)),
  
  updateCustomer: publicProcedure
    .input(updateCustomerInputSchema)
    .mutation(({ input }) => updateCustomer(input)),
  
  deleteCustomer: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => deleteCustomer(input.customer_id)),
  
  activateCustomer: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => activateCustomer(input.customer_id)),
  
  deactivateCustomer: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => deactivateCustomer(input.customer_id)),

  // Invoice management routes
  createInvoice: publicProcedure
    .input(createInvoiceInputSchema)
    .mutation(({ input }) => createInvoice(input)),
  
  getInvoices: publicProcedure
    .query(() => getInvoices()),
  
  getInvoiceById: publicProcedure
    .input(z.object({ invoice_id: z.number() }))
    .query(({ input }) => getInvoiceById(input.invoice_id)),
  
  getInvoicesByCustomer: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .query(({ input }) => getInvoicesByCustomer(input.customer_id)),
  
  updateInvoice: publicProcedure
    .input(updateInvoiceInputSchema)
    .mutation(({ input }) => updateInvoice(input)),
  
  generateMonthlyInvoices: publicProcedure
    .input(z.object({ periode: z.string() }))
    .mutation(({ input }) => generateMonthlyInvoices(input.periode)),
  
  getOverdueInvoices: publicProcedure
    .query(() => getOverdueInvoices()),

  // Payment management routes
  createPayment: publicProcedure
    .input(createPaymentInputSchema)
    .mutation(({ input }) => createPayment(input)),
  
  getPayments: publicProcedure
    .query(() => getPayments()),
  
  getPaymentsByInvoice: publicProcedure
    .input(z.object({ invoice_id: z.number() }))
    .query(({ input }) => getPaymentsByInvoice(input.invoice_id)),
  
  getPaymentsByCustomer: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .query(({ input }) => getPaymentsByCustomer(input.customer_id)),
  
  generatePaymentReceipt: publicProcedure
    .input(z.object({ payment_id: z.number() }))
    .mutation(({ input }) => generatePaymentReceipt(input.payment_id)),

  // Dashboard routes
  getDashboardStats: publicProcedure
    .query(() => getDashboardStats()),
  
  getCustomerGrowthChart: publicProcedure
    .input(z.object({ days: z.number() }))
    .query(({ input }) => getCustomerGrowthChart(input.days)),
  
  getRevenueChart: publicProcedure
    .input(z.object({ months: z.number() }))
    .query(({ input }) => getRevenueChart(input.months)),
  
  getOnlineCustomersChart: publicProcedure
    .query(() => getOnlineCustomersChart()),

  // Mikrotik integration routes
  syncPppoeSecrets: publicProcedure
    .mutation(() => syncPppoeSecrets()),
  
  createPppoeSecret: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => createPppoeSecret(input.customer_id)),
  
  updatePppoeSecret: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => updatePppoeSecret(input.customer_id)),
  
  deletePppoeSecret: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => deletePppoeSecret(input.customer_id)),
  
  enablePppoeSecret: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => enablePppoeSecret(input.customer_id)),
  
  disablePppoeSecret: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => disablePppoeSecret(input.customer_id)),
  
  getActiveSessions: publicProcedure
    .query(() => getActiveSessions()),
  
  getSessionByCustomer: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .query(({ input }) => getSessionByCustomer(input.customer_id)),
  
  disconnectSession: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => disconnectSession(input.customer_id)),

  // Reports routes
  getBillingReport: publicProcedure
    .input(z.object({ start_date: z.string(), end_date: z.string() }))
    .query(({ input }) => getBillingReport(new Date(input.start_date), new Date(input.end_date))),
  
  getRevenueReport: publicProcedure
    .input(z.object({ start_date: z.string(), end_date: z.string() }))
    .query(({ input }) => getRevenueReport(new Date(input.start_date), new Date(input.end_date))),
  
  getCustomerReport: publicProcedure
    .query(() => getCustomerReport()),
  
  exportReportToExcel: publicProcedure
    .input(z.object({ report_data: z.any(), filename: z.string() }))
    .mutation(({ input }) => exportReportToExcel(input.report_data, input.filename)),
  
  exportReportToPdf: publicProcedure
    .input(z.object({ report_data: z.any(), filename: z.string() }))
    .mutation(({ input }) => exportReportToPdf(input.report_data, input.filename)),

  // Notification routes
  sendBillingReminder: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => sendBillingReminder(input.customer_id)),
  
  sendBillingReminders: publicProcedure
    .mutation(() => sendBillingReminders()),
  
  sendPaymentConfirmation: publicProcedure
    .input(z.object({ payment_id: z.number() }))
    .mutation(({ input }) => sendPaymentConfirmation(input.payment_id)),
  
  handlePaymentWebhook: publicProcedure
    .input(z.object({ webhook_data: z.any() }))
    .mutation(({ input }) => handlePaymentWebhook(input.webhook_data)),
  
  sendOverdueNotice: publicProcedure
    .input(z.object({ customer_id: z.number() }))
    .mutation(({ input }) => sendOverdueNotice(input.customer_id))
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`RT/RW-Net Management TRPC server listening at port: ${port}`);
}

start();

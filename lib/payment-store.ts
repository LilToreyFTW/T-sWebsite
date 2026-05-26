import "server-only";

export type FulfillmentStatus = "pending" | "review_needed" | "fulfilled";

export type PaymentRecord = {
  id: string;
  stripeSessionId: string;
  stripePaymentIntentId?: string | null;
  customerName: string;
  customerEmail: string;
  projectName: string;
  serviceId: string;
  serviceName: string;
  amountCents: number;
  currency: string;
  status: string;
  fulfillmentStatus: FulfillmentStatus;
  createdAt: string;
  updatedAt: string;
};

export type ProjectRecord = {
  id: string;
  customerName: string;
  customerEmail: string;
  projectName: string;
  projectType: string;
  githubRepoUrl?: string;
  domainName?: string;
  paymentStatus: "Unpaid" | "Deposit Paid" | "Paid" | "Waiting for Quote";
  projectStatus: "New Request" | "Awaiting Payment" | "Paid" | "In Progress" | "Waiting on Customer" | "Completed";
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export async function listPayments(): Promise<PaymentRecord[]> {
  // TODO: Connect Prisma or another database here before accepting live payment tracking.
  return [];
}

export async function listProjects(): Promise<ProjectRecord[]> {
  // TODO: Connect website request storage here so owner project tracking persists.
  return [];
}

export async function recordStripeCheckoutSession(): Promise<void> {
  // Stripe webhooks are the payment source of truth. Persist completed sessions here once a database is connected.
}

export async function getOwnerDashboardStats() {
  const payments = await listPayments();
  const projects = await listProjects();

  return {
    totalPaidOrders: payments.filter((payment) => payment.status === "paid").length,
    totalCompletedPaymentValueCents: payments
      .filter((payment) => payment.status === "paid")
      .reduce((total, payment) => total + payment.amountCents, 0),
    recentPayments: payments.slice(0, 5),
    pendingProjects: projects.filter((project) => project.projectStatus !== "Completed").length,
    paidProjects: projects.filter((project) => project.paymentStatus === "Paid" || project.paymentStatus === "Deposit Paid").length
  };
}

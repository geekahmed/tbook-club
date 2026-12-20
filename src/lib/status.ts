/**
 * Registration and payment are tracked separately on purpose. A person can
 * have registered without paying, or a payment can fail without losing the
 * registration. Nothing here is ever set to a "success" value unless a real
 * backend or payment provider says so.
 */

export type RegistrationStatus = "interest_received" | "pending_payment" | "confirmed";
export type PaymentStatus = "not_started" | "pending" | "paid" | "failed";

export interface RegistrationResult {
  reference: string;
  registrationStatus: RegistrationStatus;
  paymentStatus: PaymentStatus;
  /** Present only when a payment provider is configured and created a checkout. */
  checkoutUrl: string | null;
}

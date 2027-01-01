/**
 * Server-only: saves each website enquiry to Firestore (collection "incoming_leads")
 * as a backup of the email. View them in the Firebase console.
 */

import { FieldValue } from "firebase-admin/firestore";
import { getAdminFirestore } from "@/lib/firebase/admin";

const COLLECTION = "incoming_leads";

export type IncomingLeadCreate = {
  customerName: string;
  phone: string;
  email: string;
  suburb: string;
  postcode?: string;
  serviceType: string;
  title: string;
  description: string;
  source: "roofix-website";
};

/** Writes an enquiry and returns its document id, or null if Firestore is not configured. */
export async function writeIncomingLead(data: IncomingLeadCreate): Promise<string | null> {
  const db = getAdminFirestore();
  if (!db) return null;
  const ref = await db.collection(COLLECTION).add({
    ...data,
    createdAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

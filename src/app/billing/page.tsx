import type { Metadata } from "next";
import { BillingEditor } from "./billing-editor";

export const metadata: Metadata = {
  title: "Sample billing",
  description: "Create and print a sample Aptilune invoice from your phone.",
};

export default function BillingPage() {
  return <BillingEditor />;
}

import { BadgeCheck, Truck, Wallet } from "lucide-react";
import { ORIGINAL_GUARANTEE, PAYMENT_NOTE, SHIPPING_NOTE } from "@/lib/site";

// Only real values render. Fill the constants in lib/site.js; nothing here is invented.
export function getTrustPoints() {
  const points = [];

  if (SHIPPING_NOTE) points.push({ key: "shipping", Icon: Truck, label: SHIPPING_NOTE });
  if (PAYMENT_NOTE) points.push({ key: "payment", Icon: Wallet, label: PAYMENT_NOTE });
  if (ORIGINAL_GUARANTEE) {
    points.push({ key: "original", Icon: BadgeCheck, label: "عطور أصلية 100%" });
  }

  return points;
}

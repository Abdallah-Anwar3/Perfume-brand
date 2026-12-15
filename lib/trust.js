import { BadgeCheck, RefreshCcw, Truck } from "lucide-react";
import { ORIGINAL_GUARANTEE, RETURN_WINDOW_DAYS, SHIPPING_NOTE } from "@/lib/site";

// Only real values render. Fill the constants in lib/site.js; nothing here is invented.
export function getTrustPoints() {
  const points = [];

  if (SHIPPING_NOTE) {
    points.push({ key: "shipping", Icon: Truck, label: SHIPPING_NOTE });
  }

  if (RETURN_WINDOW_DAYS) {
    points.push({
      key: "exchange",
      Icon: RefreshCcw,
      label: `استبدال خلال ${RETURN_WINDOW_DAYS} أيام لو العلبة مقفولة`,
    });
  }

  if (ORIGINAL_GUARANTEE) {
    points.push({ key: "original", Icon: BadgeCheck, label: "عطور أصلية 100%" });
  }

  return points;
}

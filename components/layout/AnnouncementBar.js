import { SHIPPING_NOTE } from "@/lib/site";

export default function AnnouncementBar() {
  if (!SHIPPING_NOTE) return null;

  return (
    <div className="bg-brass text-deep">
      <p className="mx-auto max-w-6xl px-4 py-2 text-center text-sm font-bold">
        {SHIPPING_NOTE}
      </p>
    </div>
  );
}

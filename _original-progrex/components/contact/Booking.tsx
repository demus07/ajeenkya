"use client";

import Cal from "@calcom/embed-react";
import { contact } from "@/content/site";

export function Booking() {
  return (
    <div className="min-h-[640px] overflow-hidden">
      <Cal
        calLink={contact.calLink}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
        config={{ layout: "month_view", theme: "light" }}
      />
    </div>
  );
}

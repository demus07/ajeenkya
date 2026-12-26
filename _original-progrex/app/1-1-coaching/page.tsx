import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";

export const metadata: Metadata = { title: "1:1 Coaching — Progrex" };

export default function Page() {
  return <ServicePage slug="1-1-coaching" />;
}

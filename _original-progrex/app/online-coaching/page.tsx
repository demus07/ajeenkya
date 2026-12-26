import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";

export const metadata: Metadata = { title: "Online coaching — Progrex" };

export default function Page() {
  return <ServicePage slug="online-coaching" />;
}

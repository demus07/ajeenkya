import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";

export const metadata: Metadata = { title: "Group coaching — Progrex" };

export default function Page() {
  return <ServicePage slug="group-coaching" />;
}

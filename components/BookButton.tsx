import { bookingHref } from "@/content/site";
import { Button } from "./ui";

// One booking link for the whole page: Calendly once it is set, WhatsApp until then.
export function BookButton({
  children = "Book a free call",
  variant,
  className,
}: {
  children?: string;
  variant?: "accent" | "line";
  className?: string;
}) {
  return (
    <Button href={bookingHref || "/#start"} external={Boolean(bookingHref)} variant={variant} className={className}>
      {children}
    </Button>
  );
}

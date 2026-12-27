import { bookingHref } from "@/content/site";
import { Button } from "./ui";

// One booking link for the whole page: Calendly once it is set, WhatsApp until then.
export function BookButton({
  children = "Book a free call",
  variant,
  className,
}: {
  children?: string;
  variant?: "light" | "dark";
  className?: string;
}) {
  return (
    <Button
      href={bookingHref || "/#book"}
      external={Boolean(bookingHref)}
      variant={variant}
      className={className}
    >
      {children}
    </Button>
  );
}

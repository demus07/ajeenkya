import { contact } from "@/content/site";
import { Button } from "./ui";

// One booking link for the whole page. Until it is set, buttons lead to the closing section.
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
      href={contact.bookingUrl || "/#book"}
      external={Boolean(contact.bookingUrl)}
      variant={variant}
      className={className}
    >
      {children}
    </Button>
  );
}

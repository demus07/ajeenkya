import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[80svh] flex-col items-start justify-end gap-6 pb-24 pt-40">
      <h1 className="t-display">Page not found</h1>
      <p className="t-lead text-muted">The page you’re looking for doesn’t exist or has moved.</p>
      <Button href="/">Back home</Button>
    </Container>
  );
}

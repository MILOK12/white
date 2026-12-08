import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Pusta strona" }] }),
  component: Index,
});

function Index() {
  return <div className="min-h-screen bg-background" />;
}

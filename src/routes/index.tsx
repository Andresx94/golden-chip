import { createFileRoute } from "@tanstack/react-router";
import { Prototype } from "../prototype/Prototype";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Golden Chip — Keep the rhythm" },
      { name: "description", content: "A premium, cinematic mobile companion for the night. Golden Chip helps you keep your rhythm — never count." },
      { property: "og:title", content: "Golden Chip — Keep the rhythm" },
      { property: "og:description", content: "Enjoy the night. Keep the rhythm. A calm, playful, motion-first prototype." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Golden Chip — Keep the rhythm" },
      { name: "twitter:description", content: "Enjoy the night. Keep the rhythm." },
    ],
  }),
  component: Index,
});

function Index() {
  return <Prototype />;
}

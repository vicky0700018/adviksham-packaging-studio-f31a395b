import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "../components/public-pages";
import { SiteFooter, SiteHeader } from "../components/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Adviksham Enterprises — Packaging & Printing in Pune" },
      { name: "description", content: "Explore packaging, print solutions and selected work by Adviksham Enterprises in Pune." },
      { property: "og:title", content: "Adviksham Enterprises — Packaging & Printing in Pune" },
      { property: "og:description", content: "Thoughtful packaging and printing solutions for modern businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomeRoute,
});

function HomeRoute() {
  return (
    <>
      <SiteHeader />
      <main>
        <HomePage />
      </main>
      <SiteFooter />
    </>
  );
}

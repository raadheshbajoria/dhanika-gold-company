import { createFileRoute, redirect } from "@tanstack/react-router";

// The company has one office; the old address is kept so saved links still work.
export const Route = createFileRoute("/branches")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/office", statusCode: 301 });
  },
});

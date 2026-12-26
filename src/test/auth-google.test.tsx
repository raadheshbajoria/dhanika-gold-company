import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRouteWithContext,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Route as AuthRoute } from "@/routes/auth";

const authMocks = vi.hoisted(() => ({
  getSession: vi.fn(async () => ({ data: { session: null } })),
  onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
  signInWithOAuth: vi.fn(async () => ({ error: null })),
}));

vi.mock("@/lib/backend-client", () => ({
  supabase: { auth: authMocks },
}));

describe("Google staff sign-in", () => {
  it("uses native Supabase OAuth and returns to the public auth page", async () => {
    const queryClient = new QueryClient();
    const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({
      staticData: { sitemap: false },
      component: () => <Outlet />,
    });
    const routeTree = rootRoute.addChildren([
      AuthRoute.update({ id: "/auth", path: "/auth", getParentRoute: () => rootRoute } as never),
    ]);
    const router = createRouter({
      routeTree,
      context: { queryClient },
      history: createMemoryHistory({ initialEntries: ["/auth"] }),
    });
    render(<RouterProvider router={router} />);

    const googleButton = await screen.findByRole("button", { name: "Continue with Google" });
    expect(screen.queryByRole("button", { name: "Continue with Lovable" })).not.toBeInTheDocument();
    fireEvent.click(googleButton);

    await waitFor(() => {
      expect(authMocks.signInWithOAuth).toHaveBeenCalledWith({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth` },
      });
    });
  });
});

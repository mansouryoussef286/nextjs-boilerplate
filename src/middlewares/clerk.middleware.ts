import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/home(.*)",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/unauthorized(.*)",
]);

export const withClerk = clerkMiddleware(async (auth, req) => {
  // console.log("🧑‍💼 Clerk middleware called");
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

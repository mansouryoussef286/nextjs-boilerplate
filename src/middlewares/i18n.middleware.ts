import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["en", "ar"],
  defaultLocale: "en",
});

export const config = {
  // Match all request paths
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};

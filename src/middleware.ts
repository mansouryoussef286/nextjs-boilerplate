import { withNonce } from "./middlewares/withNonce.middleware";
import { withClerk } from "./middlewares/clerk.middleware copy";
import { chainMiddlewares } from "./middlewares/chainMiddleware";

// nextjs middlewares only apply for the requests going to the nextjs server itself
// meaning the requests to the external api for example will not go through these middlewares
// to apply request changes we will need to proxy it to the requests to the external servers
export default chainMiddlewares([withNonce, withClerk]);

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};


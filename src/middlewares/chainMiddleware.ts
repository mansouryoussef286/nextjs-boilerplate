import { NextFetchEvent, NextMiddleware, NextRequest, NextResponse } from "next/server";
import { middleware } from "./types";
import { NextMiddlewareResult } from "next/dist/server/web/types";

export function chainMiddlewares(
  middlewares: Array<middleware | NextMiddleware>
): middleware {
  return async (
    req: NextRequest,
    evt: NextFetchEvent
  ): Promise<NextResponse | NextMiddlewareResult> => {
  let response: NextResponse | NextMiddlewareResult = NextResponse.next();

    for (const middleware of middlewares) {
      const result = await middleware(req, evt);

      // If middleware returns a real response (redirect, rewrite, etc.), respect it
      if (result && result !== NextResponse.next()) {
        response = result;
        // optionally break if you don’t want later middlewares to override
        // break;
      }
    }

    return response;
  };
}
import { NextMiddlewareResult } from "next/dist/server/web/types";
import { NextFetchEvent, NextRequest, NextResponse } from "next/server";

export type middleware = (
  req: NextRequest,
  evt: NextFetchEvent
) => Promise<NextResponse | NextMiddlewareResult>;

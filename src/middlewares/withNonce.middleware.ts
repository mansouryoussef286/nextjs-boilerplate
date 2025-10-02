import { NextFetchEvent, NextRequest, NextResponse } from "next/server";

// Middleware to add a nonce to each request
// can be used to log requests from the nextjs server itself 
export const withNonce = async function middleware1(
  req: NextRequest,
  evt: NextFetchEvent
): Promise<NextResponse> {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  req.headers.set("x-nonce", nonce);
  // console.log("withNonce middleware called, nonce:", nonce);
  return NextResponse.next();
};

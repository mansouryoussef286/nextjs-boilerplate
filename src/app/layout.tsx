import type { Metadata } from "next";
import "@/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { mainMetadata } from "./metadata";
import {
  ClerkProvider
} from '@clerk/nextjs'
import { arSA, enUS } from "@clerk/localizations"; // Clerk provides some built-ins
import WebsocketConnector from "@/lib/websocket/websocketConnector";


export const metadata: Metadata = mainMetadata;


export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const clerkLocalization = locale === "ar" ? arSA : enUS;

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>
        <NextIntlClientProvider>
          <ClerkProvider localization={clerkLocalization}>
            <WebsocketConnector />

            {children}
          </ClerkProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

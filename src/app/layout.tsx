import type { Metadata } from "next";
import "@/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { mainMetadata } from "./metadata";

import WebsocketConnector from "@/lib/websocket/websocketConnector";
import { ThemeProviderClient } from "@/components/themeProviderClient";
import { ClerkProviderClient } from "@/components/ClerkProviderClient";
import UpdateChecker from "./updateChecker";

export const metadata: Metadata = mainMetadata;


export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider>
          <ThemeProviderClient>
            <ClerkProviderClient>
              <WebsocketConnector />
              <UpdateChecker />
              {children}
            </ClerkProviderClient>
          </ThemeProviderClient>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

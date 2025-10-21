"use client";

import React, { use, useEffect, useMemo, useState } from 'react';
import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { useTheme } from 'next-themes';
import type { ComponentProps } from 'react';
import { arSA, enUS } from '@clerk/localizations';
import { useLocale } from 'next-intl';
import { LocalizationResource } from '@clerk/types';

type ClerkAppearance = ComponentProps<typeof ClerkProvider>['appearance'];


export function ClerkProviderClient({ children }: { children: React.ReactNode }) {
    const { resolvedTheme } = useTheme();
    const currentLocale = useLocale();

    const [clerkLocalization, setClerkLocalization] =
        useState<LocalizationResource>(enUS);
    const [appearance, setAppearance] = useState<ClerkAppearance>({
        baseTheme: undefined
    });

    useEffect(() => {
        setClerkLocalization(
            currentLocale === 'ar' ? arSA : enUS
        );

        setAppearance({
            baseTheme: resolvedTheme === 'dark' ? dark : undefined
        });
    }, [currentLocale, resolvedTheme]);

    // console.log(clerkLocalization, appearance?.baseTheme);
    return (
        <ClerkProvider appearance={appearance} localization={clerkLocalization} >
            {children}
        </ClerkProvider>
    );
}
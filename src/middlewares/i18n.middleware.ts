
// import { NextFetchEvent, NextRequest, NextResponse } from 'next/server'

// import { i18nConfig } from '@/i18n/i18n-config'
// import { getLocale } from './get-locale'

// import type { MiddlewareFactory } from '../@types'

// export const withI18n: MiddlewareFactory = (next) => {
//   return async (request: NextRequest, event: NextFetchEvent) => {
//     const pathname = request.nextUrl.pathname
//     const locale = getLocale(request)
//     const localeInPath = i18nConfig.locales.find((locale) => {
//       return pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
//     })

//     // Locale is NOT in the path
//     if (localeInPath == null) {
//       // Used for either a rewrite, or redirect in the case of the default
//       // language. Also ensure that any query string values are preserved
//       // via request.nextUrl.search
//       let path = `/${locale}${pathname.startsWith('/') ? '' : '/'}${pathname}`
//       if (request.nextUrl?.search != null) {
//         path += request.nextUrl.search
//       }
//       if (locale === i18nConfig.defaultLocale) {
//         // Default language - so leave it out of the visible browser URL,
//         // but rewrite for Next.js locale params support.
//         return NextResponse.rewrite(new URL(path, request.url), { request })
//       } else {
//         // NOT the default language - so redirect with the new 'locale'
//         // containing URL.
//         return NextResponse.redirect(new URL(path, request.url))
//       }
//     } else {
//       // We have a locale in the URL, so check to see it matches
//       // the detected locale from getLocale above.
//       if (localeInPath !== locale) {
//         // There's a mismatch
//         let path: string
//         if (locale === i18nConfig.defaultLocale) {
//           path = pathname.includes(`/${localeInPath}/`)
//             ? pathname.replace(`/${localeInPath}`, '')
//             : pathname.replace(`/${localeInPath}`, '/')
//           if (request.nextUrl?.search != null) {
//             path += request.nextUrl.search
//           }
//         } else {
//           path = pathname.includes(`/${localeInPath}/`)
//             ? pathname.replace(`/${localeInPath}`, locale)
//             : pathname.replace(`/${localeInPath}`, `/${locale}`)
//           if (request.nextUrl?.search != null) {
//             path += request.nextUrl.search
//           }
//         }
//         return NextResponse.redirect(new URL(path, request.url))
//       } else {
//         return next(request, event)
//       }
//     }
//   }
// }













// import createMiddleware from "next-intl/middleware";

// export default createMiddleware({
//   locales: ["en", "ar"],
//   defaultLocale: "en",
// });

// export const config = {
//   // Match all request paths
//   matcher: ["/((?!api|_next|.*\\..*).*)"],
// };

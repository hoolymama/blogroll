import { NextResponse } from "next/server";
import siteConfig from "../site.config.js";

const protectedPages = siteConfig.pages
  .filter((p) => p.password)
  .reduce((acc, p) => {
    acc[`/${p.slug}`] = `auth_${p.slug}`;
    return acc;
  }, {});

export function middleware(request) {
  const { pathname } = request.nextUrl;

  for (const [prefix, cookieName] of Object.entries(protectedPages)) {
    if (pathname === prefix || pathname.startsWith(prefix + "/")) {
      const cookie = request.cookies.get(cookieName);
      if (!cookie || cookie.value !== "granted") {
        const url = request.nextUrl.clone();
        url.pathname = "/unlock";
        url.searchParams.set("section", prefix.slice(1));
        url.searchParams.set("redirect", pathname);
        return NextResponse.redirect(url);
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|unlock|favicon\\.ico).+)"],
};

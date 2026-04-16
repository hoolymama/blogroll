import { NextResponse } from "next/server";
import siteConfig from "../../../../site.config.js";

const passwordMap = Object.fromEntries(
  siteConfig.pages.filter((p) => p.password).map((p) => [p.slug, p.password])
);

const protectedCookies = Object.fromEntries(
  siteConfig.pages.filter((p) => p.password).map((p) => [`/${p.slug}`, `auth_${p.slug}`])
);

export async function POST(request) {
  const { section, password } = await request.json();

  const isMaster =
    siteConfig.masterPassword && password === siteConfig.masterPassword;
  const isSectionMatch = passwordMap[section] === password;

  if (!isMaster && !isSectionMatch) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });

  const cookieOpts = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  };

  if (isMaster) {
    for (const cookieName of Object.values(protectedCookies)) {
      response.cookies.set(cookieName, "granted", cookieOpts);
    }
  } else {
    const cookieName = protectedCookies[`/${section}`];
    if (cookieName) {
      response.cookies.set(cookieName, "granted", cookieOpts);
    }
  }

  return response;
}

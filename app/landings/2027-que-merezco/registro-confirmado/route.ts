import { NextRequest, NextResponse } from "next/server";
import { getCampaignConfig } from "@/lib/campaigns";
import {
  createRegistrationSessionPayload,
  encodeRegistrationSession,
  getRegistrationCookieName,
  getRegistrationIntentCookieName,
  getRegistrationSessionCookieOptions,
  readRegistrationIntentToken,
} from "@/lib/landing-platform/campaign-session";

const slug = "2027-que-merezco";

export async function GET(request: NextRequest) {
  const successUrl = new URL(`/landings/${slug}/gracias`, request.url);
  const failureUrl = new URL(`/landings/${slug}?registro=requerido`, request.url);
  const config = getCampaignConfig(slug);
  const intent = readRegistrationIntentToken(
    slug,
    request.cookies.get(getRegistrationIntentCookieName(slug))?.value,
  );

  if (!config || !intent || intent.formId !== 423 || intent.campaignSlug !== slug) {
    return NextResponse.redirect(failureUrl);
  }

  const response = NextResponse.redirect(successUrl);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  response.cookies.set(
    getRegistrationCookieName(slug),
    encodeRegistrationSession(createRegistrationSessionPayload(config)),
    getRegistrationSessionCookieOptions(),
  );
  response.cookies.delete(getRegistrationIntentCookieName(slug));
  return response;
}

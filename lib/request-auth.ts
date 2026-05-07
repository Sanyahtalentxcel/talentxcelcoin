import { isAdminRequest } from "@/lib/admin-auth";

export function isAutomationRequest(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const url = new URL(request.url);
  const provided = request.headers.get("x-cron-secret") || url.searchParams.get("secret");
  const bearer = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  return isAdminRequest(request) || Boolean(cronSecret && (provided === cronSecret || bearer === cronSecret));
}

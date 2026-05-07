import type { SocialPlatform } from "@/lib/social/engine";

export type PublishablePost = {
  id: string;
  platform: SocialPlatform;
  title?: string | null;
  body: string;
  link_url?: string | null;
  payload?: Record<string, unknown> | null;
};

export type PublishResult = {
  status: "success" | "failed" | "skipped";
  externalPostId?: string;
  response?: Record<string, unknown>;
  error?: string;
};

function missing(name: string): PublishResult {
  return { status: "skipped", error: `Missing official API configuration: ${name}` };
}

async function parseResponse(response: Response) {
  const text = await response.text();
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return { text };
  }
}

async function graphPost(post: PublishablePost): Promise<PublishResult> {
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const token = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!pageId || !token) return missing("FACEBOOK_PAGE_ID and FACEBOOK_PAGE_ACCESS_TOKEN");

  const response = await fetch(`https://graph.facebook.com/v20.0/${pageId}/feed`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: post.body, link: post.link_url || undefined, access_token: token })
  });
  const data = await parseResponse(response);
  if (!response.ok) return { status: "failed", response: data, error: String(data.error || response.statusText) };
  return { status: "success", externalPostId: String(data.id || ""), response: data };
}

async function xPost(post: PublishablePost): Promise<PublishResult> {
  const token = process.env.X_USER_ACCESS_TOKEN;
  if (!token) return missing("X_USER_ACCESS_TOKEN with tweet.write scope");

  const response = await fetch("https://api.x.com/2/tweets", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ text: post.body })
  });
  const data = await parseResponse(response);
  if (!response.ok) return { status: "failed", response: data, error: String(data.detail || data.title || response.statusText) };
  const tweet = data.data as { id?: string } | undefined;
  return { status: "success", externalPostId: tweet?.id, response: data };
}

async function linkedInPost(post: PublishablePost): Promise<PublishResult> {
  const token = process.env.LINKEDIN_ACCESS_TOKEN;
  const author = process.env.LINKEDIN_AUTHOR_URN;
  if (!token || !author) return missing("LINKEDIN_ACCESS_TOKEN and LINKEDIN_AUTHOR_URN");

  const response = await fetch("https://api.linkedin.com/v2/ugcPosts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "X-Restli-Protocol-Version": "2.0.0"
    },
    body: JSON.stringify({
      author,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: { text: post.body },
          shareMediaCategory: "NONE"
        }
      },
      visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" }
    })
  });
  const data = await parseResponse(response);
  if (!response.ok) return { status: "failed", response: data, error: String(data.message || response.statusText) };
  return { status: "success", externalPostId: response.headers.get("x-restli-id") || undefined, response: data };
}

async function telegramPost(post: PublishablePost): Promise<PublishResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return missing("TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID");

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: post.body, disable_web_page_preview: false })
  });
  const data = await parseResponse(response);
  if (!response.ok || data.ok === false) return { status: "failed", response: data, error: String(data.description || response.statusText) };
  const result = data.result as { message_id?: number } | undefined;
  return { status: "success", externalPostId: result?.message_id ? String(result.message_id) : undefined, response: data };
}

async function whatsAppPost(post: PublishablePost): Promise<PublishResult> {
  const token = process.env.WHATSAPP_CLOUD_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const recipient = process.env.WHATSAPP_TEST_RECIPIENT;
  if (!token || !phoneNumberId || !recipient) {
    return missing("WHATSAPP_CLOUD_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID, and an opted-in WHATSAPP_TEST_RECIPIENT");
  }

  const response = await fetch(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: recipient,
      type: "text",
      text: { preview_url: true, body: post.body }
    })
  });
  const data = await parseResponse(response);
  if (!response.ok) return { status: "failed", response: data, error: String(data.error || response.statusText) };
  const messages = data.messages as Array<{ id?: string }> | undefined;
  return { status: "success", externalPostId: messages?.[0]?.id, response: data };
}

function youtubePost(post: PublishablePost): PublishResult {
  const hasVideo = Boolean(post.payload?.videoAssetUrl);
  if (!hasVideo) {
    return {
      status: "skipped",
      error: "YouTube Shorts publishing requires a generated video asset and OAuth upload flow. Script remains queued."
    };
  }
  return {
    status: "skipped",
    error: "YouTube upload adapter is configured as a safe extension point; add OAuth video upload before enabling."
  };
}

export async function publishWithOfficialApi(post: PublishablePost): Promise<PublishResult> {
  try {
    if (post.platform === "facebook") return graphPost(post);
    if (post.platform === "x") return xPost(post);
    if (post.platform === "linkedin") return linkedInPost(post);
    if (post.platform === "telegram") return telegramPost(post);
    if (post.platform === "whatsapp") return whatsAppPost(post);
    if (post.platform === "youtube") return youtubePost(post);
    return { status: "skipped", error: "Unsupported platform." };
  } catch (error) {
    return { status: "failed", error: error instanceof Error ? error.message : "Publishing failed." };
  }
}

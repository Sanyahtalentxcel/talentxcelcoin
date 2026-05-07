export const site = {
  name: "TalentXcel Ecosystem",
  domain: "talentxcelcoin.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://talentxcelcoin.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999",
  social: {
    channels: [
      {
        label: "Facebook Profile",
        url: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/profile.php?id=61557572788060"
      },
      {
        label: "Facebook Profile 2",
        url: process.env.NEXT_PUBLIC_FACEBOOK_PROFILE_2_URL || "https://www.facebook.com/profile.php?id=61561432565624"
      },
      {
        label: "Facebook Profile 3",
        url: process.env.NEXT_PUBLIC_FACEBOOK_PROFILE_3_URL || "https://www.facebook.com/profile.php?id=61564815811488"
      },
      {
        label: "Facebook Page",
        url: process.env.NEXT_PUBLIC_FACEBOOK_PAGE_URL || "https://www.facebook.com/talentxcel/"
      },
      {
        label: "YouTube",
        url: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@TalentXcel"
      },
      {
        label: "YouTube Channel",
        url: process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_URL || "https://www.youtube.com/channel/UCPPLwLYpt0T7Nm_SFPcoMdg"
      },
      {
        label: "X",
        url: process.env.NEXT_PUBLIC_X_URL || "https://x.com/TalentxcelS"
      }
    ]
  },
  description:
    "TalentXcel is building AI-powered platforms for careers, communication, colleges, communities, logistics, and the future of digital ecosystems."
};

export const seoKeywords = [
  "AI careers India",
  "AI resume platform",
  "student networking platform",
  "college operating system",
  "AI communication platform",
  "logistics intelligence platform",
  "AI jobs India",
  "campus hiring platform",
  "AI social platform"
];

export function absoluteUrl(path = "") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

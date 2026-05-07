import { PlatformPage, platformMetadata } from "@/components/platform-page";

export const metadata = platformMetadata("colleges");

export default function CollegesPage() {
  return <PlatformPage slug="colleges" />;
}

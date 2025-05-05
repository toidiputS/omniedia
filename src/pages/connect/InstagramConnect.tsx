
import ConnectPlatform from "@/components/connect/ConnectPlatform";
import { Instagram } from "lucide-react";

export default function InstagramConnect() {
  return (
    <ConnectPlatform
      platform="Instagram"
      icon={<Instagram className="h-8 w-8 text-[#E1306C]" />}
      benefits={[
        "Track follower growth and engagement metrics",
        "Analyze post performance and audience insights",
        "Include Instagram metrics in your Global Social Score",
        "Compare your Instagram performance with other platforms"
      ]}
      permissions={[
        "Read access to your public profile information",
        "Access to follower count and engagement metrics",
        "Access to post data and analytics",
        "We don't request access to post on your behalf or message your followers"
      ]}
      isConnected={true}
    />
  );
}

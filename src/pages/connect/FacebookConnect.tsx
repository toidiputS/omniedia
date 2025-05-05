
import ConnectPlatform from "@/components/connect/ConnectPlatform";
import { Facebook } from "lucide-react";

export default function FacebookConnect() {
  return (
    <ConnectPlatform
      platform="Facebook"
      icon={<Facebook className="h-8 w-8 text-[#1877F2]" />}
      benefits={[
        "Track page likes and follower growth",
        "Analyze post performance and engagement metrics",
        "Include Facebook metrics in your Global Social Score",
        "Compare your Facebook performance with other platforms"
      ]}
      permissions={[
        "Read access to your public page information",
        "Access to follower count and engagement metrics",
        "Access to post data and analytics",
        "We don't request access to post on your behalf or message your followers"
      ]}
      isConnected={false}
    />
  );
}

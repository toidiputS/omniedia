
import ConnectPlatform from "@/components/connect/ConnectPlatform";
import { Twitter } from "lucide-react";

export default function TwitterConnect() {
  return (
    <ConnectPlatform
      platform="Twitter"
      icon={<Twitter className="h-8 w-8 text-[#1DA1F2]" />}
      benefits={[
        "Track follower growth and engagement metrics",
        "Analyze tweet performance and audience insights",
        "Include Twitter metrics in your Global Social Score",
        "Compare your Twitter performance with other platforms"
      ]}
      permissions={[
        "Read access to your public profile information",
        "Access to follower count and tweet metrics",
        "Access to engagement data (likes, retweets, replies)",
        "We don't request access to tweet on your behalf or message your followers"
      ]}
      isConnected={true}
    />
  );
}


import ConnectPlatform from "@/components/connect/ConnectPlatform";
import { Youtube } from "lucide-react";

export default function YoutubeConnect() {
  return (
    <ConnectPlatform
      platform="YouTube"
      icon={<Youtube className="h-8 w-8 text-[#FF0000]" />}
      benefits={[
        "Track subscriber growth and watch time metrics",
        "Analyze video performance and viewer engagement",
        "Include YouTube metrics in your Global Social Score",
        "Compare your YouTube performance with other platforms"
      ]}
      permissions={[
        "Read access to your public channel information",
        "Access to subscriber count and video metrics",
        "Access to comments and engagement data",
        "We don't request access to upload videos or comment on your behalf"
      ]}
      isConnected={true}
    />
  );
}

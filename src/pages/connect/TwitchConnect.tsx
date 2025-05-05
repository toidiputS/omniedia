
import ConnectPlatform from "@/components/connect/ConnectPlatform";
import { Twitch } from "lucide-react";

export default function TwitchConnect() {
  return (
    <ConnectPlatform
      platform="Twitch"
      icon={<Twitch className="h-8 w-8 text-[#9146FF]" />}
      benefits={[
        "Track follower and subscriber growth",
        "Analyze stream performance and viewer engagement",
        "Include Twitch metrics in your Global Social Score",
        "Compare your Twitch performance with other platforms"
      ]}
      permissions={[
        "Read access to your public channel information",
        "Access to follower count and subscriber metrics",
        "Access to stream data and analytics",
        "We don't request access to stream or chat on your behalf"
      ]}
      isConnected={false}
    />
  );
}

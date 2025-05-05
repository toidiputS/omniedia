
import ConnectPlatform from "@/components/connect/ConnectPlatform";
import { Linkedin } from "lucide-react";

export default function LinkedinConnect() {
  return (
    <ConnectPlatform
      platform="LinkedIn"
      icon={<Linkedin className="h-8 w-8 text-[#0A66C2]" />}
      benefits={[
        "Track connection growth and profile visibility",
        "Analyze post performance and engagement metrics",
        "Include LinkedIn metrics in your Global Social Score",
        "Compare your LinkedIn performance with other platforms"
      ]}
      permissions={[
        "Read access to your public profile information",
        "Access to connection count and profile analytics",
        "Access to post data and engagement metrics",
        "We don't request access to post on your behalf or message your connections"
      ]}
      isConnected={false}
    />
  );
}

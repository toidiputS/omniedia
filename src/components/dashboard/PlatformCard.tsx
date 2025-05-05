
import { Instagram, Youtube, Twitter, Facebook, Linkedin, Twitch } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PlatformCardProps {
  platform: string;
  followers?: number;
  engagement?: number;
  isConnected: boolean;
  className?: string;
}

export default function PlatformCard({ 
  platform, 
  followers, 
  engagement = 0,
  isConnected, 
  className 
}: PlatformCardProps) {
  const icons: Record<string, any> = {
    instagram: Instagram,
    youtube: Youtube,
    twitter: Twitter,
    facebook: Facebook,
    linkedin: Linkedin,
    twitch: Twitch,
  };
  
  const Icon = icons[platform.toLowerCase()] || Instagram;
  
  const formatNumber = (num?: number) => {
    if (num === undefined) return "N/A";
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };
  
  const getProgressColor = (value: number) => {
    if (value >= 5) return "bg-green-500";
    if (value >= 2) return "bg-yellow-500";
    return "bg-red-500";
  };
  
  return (
    <Card className={cn("h-full", className)}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Icon className="h-5 w-5" />
            <span className="capitalize">{platform}</span>
          </CardTitle>
          {isConnected && (
            <span className="bg-green-500/20 text-green-600 dark:text-green-400 text-xs px-2 py-0.5 rounded-full">
              Connected
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isConnected ? (
          <>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Followers</span>
                <span className="font-medium">{formatNumber(followers)}</span>
              </div>
              <div className="flex justify-between text-sm mb-1">
                <span>Engagement Rate</span>
                <span className="font-medium">{engagement.toFixed(1)}%</span>
              </div>
              <Progress 
                value={engagement * 10} 
                className="h-2"
                indicatorClassName={getProgressColor(engagement)}
              />
            </div>
          </>
        ) : (
          <div className="text-center py-4 text-muted-foreground text-sm">
            Connect your {platform} account to see analytics
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button 
          variant={isConnected ? "outline" : "default"} 
          size="sm" 
          className="w-full"
        >
          {isConnected ? "View Details" : `Connect ${platform}`}
        </Button>
      </CardFooter>
    </Card>
  );
}

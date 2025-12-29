import { Instagram, Youtube, Twitter, Facebook, Linkedin, Twitch, LucideIcon } from "lucide-react";
import { GoldCard, GoldCardContent, GoldCardFooter, GoldCardHeader, GoldCardTitle } from "@/components/ui/gold-card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface PlatformCardProps {
  platform: string;
  followers?: number;
  engagement?: number;
  isConnected: boolean;
  className?: string;
}

// Custom Pinterest icon
const PinterestIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.001 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
  </svg>
);

// Custom TikTok icon
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
  </svg>
);

export default function PlatformCard({ 
  platform, 
  followers, 
  engagement = 0,
  isConnected, 
  className 
}: PlatformCardProps) {
  const navigate = useNavigate();
  
  const icons: Record<string, LucideIcon | React.ComponentType<{ className?: string }>> = {
    instagram: Instagram,
    youtube: Youtube,
    twitter: Twitter,
    facebook: Facebook,
    linkedin: Linkedin,
    twitch: Twitch,
    pinterest: PinterestIcon,
    tiktok: TikTokIcon,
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
  
  const handleButtonClick = () => {
    // Navigate to the connect page for both connected and unconnected platforms
    navigate(`/connect/${platform.toLowerCase()}`);
  };
  
  return (
    <GoldCard className={cn("h-full", className)}>
      <GoldCardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <GoldCardTitle className="flex items-center space-x-2">
            <Icon className="h-5 w-5" />
            <span className="capitalize">{platform}</span>
          </GoldCardTitle>
          {isConnected && (
            <span className="bg-green-500/20 text-green-600 dark:text-green-400 text-xs px-2 py-0.5 rounded-full">
              Connected
            </span>
          )}
        </div>
      </GoldCardHeader>
      <GoldCardContent className="space-y-4">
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
      </GoldCardContent>
      <GoldCardFooter>
        <Button 
          variant={isConnected ? "outline" : "default"} 
          size="sm" 
          className="w-full"
          onClick={handleButtonClick}
        >
          {isConnected ? "View Details" : `Connect ${platform}`}
        </Button>
      </GoldCardFooter>
    </GoldCard>
  );
}

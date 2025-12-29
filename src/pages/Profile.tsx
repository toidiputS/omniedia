import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Instagram, 
  Youtube, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Pencil, 
  Twitch, 
  Share2, 
  Music2, 
  Heart, 
  PlayCircle, 
  Trophy, 
  Star 
} from "lucide-react";
import { useUserProgress } from "@/hooks/useUserProgress";
import { useConnections } from "@/hooks/useConnections";
import RankBadge from "@/components/gamification/RankBadge";
import XpProgress from "@/components/gamification/XpProgress";
import AchievementBadge from "@/components/gamification/AchievementBadge";

export default function Profile() {
  const { currentXp, currentRank, nextRank, progress, badges } = useUserProgress();
  const { connections } = useConnections();

  const userProfile = {
    name: "Trader Smith",
    username: "@tradersmith",
    bio: "Digital content creator | Tech enthusiast | Photography lover",
    image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=200&h=200&fit=crop&crop=faces",
    initials: "TS",
    globalScore: 745,
    rank: 128,
    level: 7,
    levelProgress: 65,
    followers: "289K",
    engagement: "3.8%",
    views: "1.2M",
  };
  
  const earnedBadges = badges.filter(badge => badge.earned);
  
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

  const platformIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    instagram: Instagram,
    youtube: Youtube,
    twitter: Twitter,
    facebook: Facebook,
    linkedin: Linkedin,
    pinterest: PinterestIcon,
    twitch: Twitch,
    tiktok: TikTokIcon,
  };
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="text-muted-foreground">
          Review your performance and achievements
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="flex flex-col items-center">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={userProfile.image} />
                  <AvatarFallback>{userProfile.initials}</AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="sm" className="mt-2">
                  <Pencil className="h-3 w-3 mr-1" />
                  Edit
                </Button>
              </div>
              <div className="text-right">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br p-0.5">
                  <div className="absolute inset-0.5 rounded-full bg-card flex items-center justify-center">
                    <span className="font-bold text-xl bg-gradient-to-r from-omni-purple via-omni-teal to-omni-orange bg-clip-text text-transparent">{userProfile.globalScore}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Global Score</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <h2 className="text-xl font-bold">{userProfile.name}</h2>
              <p className="text-muted-foreground">{userProfile.username}</p>
              <p className="text-sm mt-2">{userProfile.bio}</p>
            </div>
            
            <div className="flex justify-center">
              <RankBadge rank={currentRank} size="md" />
            </div>
            
            <div className="border-t pt-4">
              <XpProgress 
                currentXp={currentXp} 
                currentRank={currentRank} 
                nextRank={nextRank} 
                progress={progress} 
              />
            </div>
            
            <div className="grid grid-cols-3 gap-2 border-t pt-4">
              <div className="text-center">
                <p className="font-bold">{userProfile.rank}</p>
                <p className="text-xs text-muted-foreground">Rank</p>
              </div>
              <div className="text-center">
                <p className="font-bold">{userProfile.followers}</p>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>
              <div className="text-center">
                <p className="font-bold">{userProfile.engagement}</p>
                <p className="text-xs text-muted-foreground">Engagement</p>
              </div>
            </div>
            
            <div className="border-t pt-4">
              <p className="font-medium mb-2">Connected Platforms</p>
              <div className="flex flex-wrap gap-2">
                {connections.map((platform) => {
                  const PlatformIcon = platformIcons[platform.name.toLowerCase()];
                  if (!PlatformIcon) return null;
                  
                  return (
                    <div
                      key={platform.name}
                      className={`rounded-full p-2 ${
                        platform.connected
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <PlatformIcon className="h-5 w-5" />
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-2">
          <Tabs defaultValue="badges">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Profile Details</CardTitle>
                <TabsList>
                  <TabsTrigger value="badges">Badges</TabsTrigger>
                  <TabsTrigger value="stats">Stats</TabsTrigger>
                  <TabsTrigger value="history">History</TabsTrigger>
                </TabsList>
              </div>
              <CardDescription>
                Your achievements and performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TabsContent value="badges" className="mt-0">
                <div className="space-y-6">
                  {/* Recent Achievements */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Trophy className="h-5 w-5" />
                      Recent Achievements
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {badges.filter(b => b.earned).slice(-8).map((badge) => (
                        <AchievementBadge key={badge.id} badge={badge} size="sm" />
                      ))}
                    </div>
                  </div>

                  {/* Badge Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Card className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">{earnedBadges.length}</div>
                        <div className="text-xs text-muted-foreground">Badges Earned</div>
                      </div>
                    </Card>
                    <Card className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{badges.length - earnedBadges.length}</div>
                        <div className="text-xs text-muted-foreground">Locked</div>
                      </div>
                    </Card>
                    <Card className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">
                          {badges.filter(b => b.earned && b.rarity === 'legendary').length}
                        </div>
                        <div className="text-xs text-muted-foreground">Legendary</div>
                      </div>
                    </Card>
                    <Card className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-amber-600">
                          {badges.filter(b => b.earned).reduce((sum, b) => sum + b.xpReward, 0)}
                        </div>
                        <div className="text-xs text-muted-foreground">XP From Badges</div>
                      </div>
                    </Card>
                  </div>

                  {/* All Badges Preview */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Star className="h-5 w-5" />
                      All Badges Collection
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {badges.map((badge) => (
                        <AchievementBadge key={badge.id} badge={badge} size="sm" />
                      ))}
                    </div>
                    <div className="text-center mt-6">
                      <p className="text-muted-foreground text-sm mb-2">
                        You've earned {earnedBadges.length} out of {badges.length} badges
                      </p>
                      <div className="w-full max-w-md mx-auto">
                        <Progress value={(earnedBadges.length / badges.length) * 100} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-1">
                          {((earnedBadges.length / badges.length) * 100).toFixed(1)}% Complete
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="stats" className="mt-0">
                <div className="space-y-6">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Platform Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">Instagram</span>
                            <span className="text-sm">102.5K followers</span>
                          </div>
                          <Progress value={35} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">35% of your audience</p>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">TikTok</span>
                            <span className="text-sm">87.2K followers</span>
                          </div>
                          <Progress value={30} className="h-2" indicatorClassName="bg-black" />
                          <p className="text-xs text-muted-foreground mt-1">30% of your audience</p>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">YouTube</span>
                            <span className="text-sm">58.6K subscribers</span>
                          </div>
                          <Progress value={20} className="h-2" indicatorClassName="bg-red-500" />
                          <p className="text-xs text-muted-foreground mt-1">20% of your audience</p>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">Pinterest</span>
                            <span className="text-sm">24.8K followers</span>
                          </div>
                          <Progress value={8} className="h-2" indicatorClassName="bg-red-600" />
                          <p className="text-xs text-muted-foreground mt-1">8% of your audience</p>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">Twitter</span>
                            <span className="text-sm">15.9K followers</span>
                          </div>
                          <Progress value={7} className="h-2" indicatorClassName="bg-blue-500" />
                          <p className="text-xs text-muted-foreground mt-1">7% of your audience</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Content Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-2xl font-bold">1.2M</p>
                            <p className="text-xs text-muted-foreground">Total Views</p>
                          </div>
                          <div>
                            <p className="text-2xl font-bold">487</p>
                            <p className="text-xs text-muted-foreground">Posts</p>
                          </div>
                          <div>
                            <p className="text-2xl font-bold">2,507</p>
                            <p className="text-xs text-muted-foreground">Avg. Views/Post</p>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">Likes</span>
                            <span className="text-sm">126.8K</span>
                          </div>
                          <Progress value={60} className="h-2" indicatorClassName="bg-pink-500" />
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">Comments</span>
                            <span className="text-sm">18.3K</span>
                          </div>
                          <Progress value={25} className="h-2" indicatorClassName="bg-green-500" />
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">Shares</span>
                            <span className="text-sm">9.2K</span>
                          </div>
                          <Progress value={15} className="h-2" indicatorClassName="bg-purple-500" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              <TabsContent value="history" className="mt-0">
                <div className="relative">
                  <div className="absolute h-full w-0.5 bg-muted left-2.5 top-0"></div>
                  <div className="space-y-8 relative">
                    {[
                      { date: "May 25, 2025", event: "Reached 750 Global Score", badge: "🚀" },
                      { date: "May 22, 2025", event: "TikTok Video Went Viral - 1M Views", badge: "🎵" },
                      { date: "May 18, 2025", event: "Connected Pinterest Account", badge: "📌" },
                      { date: "May 10, 2025", event: "Earned 'Content Machine' Badge", badge: "⚙️" },
                      { date: "May 3, 2025", event: "Reached 100K Followers on Instagram", badge: "📸" },
                      { date: "April 27, 2025", event: "Reached Level 7", badge: "⭐" },
                        { date: "April 15, 2025", event: "Joined Omniedia", badge: "👋" },
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4 items-start ml-1">
                        <div className="rounded-full bg-background border h-5 w-5 z-10 mt-0.5">
                          <span className="sr-only">Timeline point</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-card p-4 rounded-lg border">
                            <div className="flex justify-between">
                              <p className="font-medium">{item.event}</p>
                              <span className="text-xl">{item.badge}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{item.date}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}


import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Instagram, Youtube, Twitter, Facebook, Linkedin, Pencil } from "lucide-react";

export default function Profile() {
  const userProfile = {
    name: "Jordan Smith",
    username: "@jordansmith",
    bio: "Digital content creator | Tech enthusiast | Photography lover",
    image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=200&h=200&fit=crop&crop=faces",
    initials: "JS",
    globalScore: 745,
    rank: 128,
    level: 7,
    levelProgress: 65,
    followers: "214.5K",
    engagement: "3.8%",
    views: "1.2M",
    platforms: [
      { name: "instagram", connected: true },
      { name: "youtube", connected: true },
      { name: "twitter", connected: true },
      { name: "facebook", connected: false },
      { name: "linkedin", connected: false },
    ],
  };
  
  const badges = [
    {
      id: "1",
      name: "Rising Star",
      description: "Gained 10,000+ followers in a month",
      icon: "🌟",
      earned: true,
    },
    {
      id: "2",
      name: "Content Machine",
      description: "Posted consistently for 30 days",
      icon: "⚙️",
      earned: true,
    },
    {
      id: "3",
      name: "Engagement Pro",
      description: "Maintained 5%+ engagement for a week",
      icon: "🔥",
      earned: true,
    },
    {
      id: "4",
      name: "Multi-Platform",
      description: "Connected 3+ social platforms",
      icon: "🌐",
      earned: true,
    },
    {
      id: "5",
      name: "Viral Creator",
      description: "Had a post reach 100K+ views",
      icon: "🚀",
      earned: true,
    },
    {
      id: "6",
      name: "Top 100 Club",
      description: "Reached top 100 on the global leaderboard",
      icon: "🏆",
      earned: false,
    },
    {
      id: "7",
      name: "Million View Club",
      description: "Reached 1M+ total views across platforms",
      icon: "👁️",
      earned: true,
    },
    {
      id: "8",
      name: "1% Engagement Club",
      description: "Top 1% engagement rate in your category",
      icon: "💎",
      earned: false,
    },
  ];
  
  const platformIcons: Record<string, any> = {
    instagram: Instagram,
    youtube: Youtube,
    twitter: Twitter,
    facebook: Facebook,
    linkedin: Linkedin,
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
                <div className="badge-base from-omni-purple to-omni-orange">
                  <div className="badge-inner">
                    <span className="font-bold text-xl score-gradient">{userProfile.globalScore}</span>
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
            
            <div className="border-t pt-4">
              <div className="flex justify-between mb-1">
                <span className="text-sm">Level {userProfile.level}</span>
                <span className="text-sm">{userProfile.levelProgress}%</span>
              </div>
              <Progress value={userProfile.levelProgress} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {100 - userProfile.levelProgress}% to Level {userProfile.level + 1}
              </p>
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
                {userProfile.platforms.map((platform) => {
                  const PlatformIcon = platformIcons[platform.name];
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
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {badges.map((badge) => (
                    <div
                      key={badge.id}
                      className={`flex flex-col items-center p-4 rounded-lg border ${
                        badge.earned 
                          ? "bg-card" 
                          : "bg-muted/50 opacity-60"
                      }`}
                    >
                      <div className={`text-3xl mb-2 ${!badge.earned && "grayscale"}`}>
                        {badge.icon}
                      </div>
                      <h3 className="font-medium text-sm text-center">{badge.name}</h3>
                      <p className="text-xs text-muted-foreground text-center mt-1">
                        {badge.description}
                      </p>
                      {badge.earned && (
                        <Badge variant="outline" className="mt-2">
                          Earned
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-center mt-6 text-muted-foreground text-sm">
                  You've earned {badges.filter(b => b.earned).length} out of {badges.length} badges
                </p>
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
                          <Progress value={48} className="h-2" />
                          <p className="text-xs text-muted-foreground mt-1">48% of your audience</p>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">YouTube</span>
                            <span className="text-sm">75.3K subscribers</span>
                          </div>
                          <Progress value={35} className="h-2" indicatorClassName="bg-red-500" />
                          <p className="text-xs text-muted-foreground mt-1">35% of your audience</p>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">Twitter</span>
                            <span className="text-sm">36.7K followers</span>
                          </div>
                          <Progress value={17} className="h-2" indicatorClassName="bg-blue-500" />
                          <p className="text-xs text-muted-foreground mt-1">17% of your audience</p>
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
                      { date: "May 18, 2025", event: "Connected Twitter Account", badge: "🔗" },
                      { date: "May 10, 2025", event: "Earned 'Content Machine' Badge", badge: "⚙️" },
                      { date: "May 3, 2025", event: "Reached 100K Followers on Instagram", badge: "📸" },
                      { date: "April 27, 2025", event: "Reached Level 7", badge: "⭐" },
                      { date: "April 15, 2025", event: "Joined OmniScore", badge: "👋" },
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

import React, { useMemo } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge as UIBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ScoreCard from "@/components/dashboard/ScoreCard";
import PlatformCard from "@/components/dashboard/PlatformCard";
import EngagementChart from "@/components/dashboard/EngagementChart";
import { GoldCard, GoldCardContent, GoldCardDescription, GoldCardHeader, GoldCardTitle } from "@/components/ui/gold-card";
import XpProgress from "@/components/gamification/XpProgress";
import RankBadge from "@/components/gamification/RankBadge";
import DailyChallenges from "@/components/gamification/DailyChallenges";
import AchievementBadge from "@/components/gamification/AchievementBadge";
import { useUserProgress, Badge } from "@/hooks/useUserProgress";
import { useConnections } from "@/hooks/useConnections";
import { 
  Trophy, 
  Flame, 
  Target, 
  Zap, 
  TrendingUp, 
  Calendar,
  Award,
  Star,
  Crown,
  Shield,
  Sparkles,
  Gem,
  Activity,
  BarChart3,
  Users,
  Eye,
  Heart,
  Pencil,
  Instagram,
  Youtube, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Twitch,
  Music2,
  PlayCircle
} from "lucide-react";

export default function Index() {
  const { 
    currentXp, 
    currentRank, 
    nextRank, 
    progress, 
    badges, 
    earnedBadges,
    streakDays
  } = useUserProgress();
  const { connections, getConnectedPlatforms } = useConnections();
  
  const connectedPlatforms = getConnectedPlatforms();
  const totalFollowers = connectedPlatforms.reduce((sum, platform) => {
    if (platform.followers) {
      const followers = parseFloat(platform.followers.replace('K', '')) * 1000;
      return sum + followers;
    }
    return sum;
  }, 0);
  
  const avgEngagement = connectedPlatforms.length > 0 
    ? connectedPlatforms.reduce((sum, platform) => sum + (platform.engagement || 0), 0) / connectedPlatforms.length 
    : 0;

  // User profile data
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

  // Calculate gamification stats
  const gamificationStats = useMemo(() => {
    const totalXpFromBadges = earnedBadges.reduce((sum, badge) => sum + badge.xpReward, 0);
    const completionRate = (earnedBadges.length / badges.length) * 100;
    const legendaryBadges = earnedBadges.filter(b => b.rarity === 'legendary');
    const mythicBadges = earnedBadges.filter(b => b.rarity === 'mythic');
    const epicBadges = earnedBadges.filter(b => b.rarity === 'epic');
    const rareBadges = earnedBadges.filter(b => b.rarity === 'rare');
    const commonBadges = earnedBadges.filter(b => b.rarity === 'common');
    
    // Category breakdown
    const milestoneBadges = earnedBadges.filter(b => b.category === 'milestone');
    const engagementBadges = earnedBadges.filter(b => b.category === 'engagement');
    const growthBadges = earnedBadges.filter(b => b.category === 'growth');
    const consistencyBadges = earnedBadges.filter(b => b.category === 'consistency');
    const specialBadges = earnedBadges.filter(b => b.category === 'special');
    const microBadges = earnedBadges.filter(b => b.category === 'micro');
    
    return {
      totalXpFromBadges,
      completionRate,
      legendaryBadges: legendaryBadges.length,
      mythicBadges: mythicBadges.length,
      epicBadges: epicBadges.length,
      rareBadges: rareBadges.length,
      commonBadges: commonBadges.length,
      milestoneBadges: milestoneBadges.length,
      engagementBadges: engagementBadges.length,
      growthBadges: growthBadges.length,
      consistencyBadges: consistencyBadges.length,
      specialBadges: specialBadges.length,
      microBadges: microBadges.length
    };
  }, [earnedBadges, badges.length]);

  // Recent achievements
  const recentAchievements = useMemo(() => {
    return earnedBadges
      .filter(badge => badge.earned)
      .slice(-6)
      .reverse();
  }, [earnedBadges]);

  // Platform icons
  const PinterestIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.001 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
    </svg>
  );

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

  const getRarityClass = (count: number, rarityName: string) => {
    const baseClass = 'rarity-indicator';
    return count > 0 ? `${baseClass} ${rarityName.toLowerCase()}` : `${baseClass} empty`;
  };

  const getBadgeProgressClass = (progress: number) => {
    const roundedProgress = Math.round(progress);
    if (roundedProgress >= 100) return 'badge-progress-100';
    if (roundedProgress >= 90) return 'badge-progress-90';
    if (roundedProgress >= 80) return 'badge-progress-80';
    if (roundedProgress >= 70) return 'badge-progress-70';
    if (roundedProgress >= 60) return 'badge-progress-60';
    if (roundedProgress >= 50) return 'badge-progress-50';
    if (roundedProgress >= 40) return 'badge-progress-40';
    if (roundedProgress >= 30) return 'badge-progress-30';
    if (roundedProgress >= 20) return 'badge-progress-20';
    if (roundedProgress >= 10) return 'badge-progress-10';
    return 'badge-progress-0';
  };

  // Calculate progress values for CSS custom properties
  const platformProgressValue = Math.min((connectedPlatforms.length / 5) * 100, 100);
  const followersProgressValue = Math.min((totalFollowers / 250000) * 100, 100);
  const badgeProgressValue = gamificationStats.completionRate;

  return (
    <div className="space-y-6">
      {/* Header with Profile Integration */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
          <p className="text-muted-foreground">
            Review your performance and achievements
          </p>
        </div>
        
        {/* Profile Summary Card */}
        <GoldCard className="w-full md:w-auto">
          <GoldCardContent className="p-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={userProfile.image} />
                <AvatarFallback>{userProfile.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{userProfile.name}</h3>
                  <UIBadge variant="secondary" className="text-xs">
                    {userProfile.username}
                  </UIBadge>
                </div>
                <div className="flex items-center gap-4 mt-1">
                  <div className="text-sm">
                    <span className="font-bold text-omni-purple">{userProfile.globalScore}</span>
                    <span className="text-muted-foreground ml-1">Global Score</span>
                  </div>
                  <RankBadge rank={currentRank} size="sm" />
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => {
                // Placeholder for edit profile functionality
                console.log('Edit profile clicked');
                // You could open a dialog/modal here or navigate to edit mode
              }}>
                <Pencil className="h-4 w-4" />
              </Button>
            </div>
          </GoldCardContent>
        </GoldCard>
      </div>

      {/* Enhanced Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <ScoreCard 
          title="Global Social Score" 
          score={userProfile.globalScore.toString()} 
          trend={5} 
          isMain 
        />
        <ScoreCard 
          title="Total Followers" 
          score={userProfile.followers} 
          trend={2.3}
        />
        <ScoreCard 
          title="Avg. Engagement" 
          score={userProfile.engagement} 
          trend={-0.5}
        />
        <ScoreCard 
          title="Content Views" 
          score={userProfile.views} 
          trend={12}
        />
      </div>

      {/* Gamification Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <GoldCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Trophy className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{earnedBadges.length}</div>
              <div className="text-xs text-muted-foreground">Badges Earned</div>
            </div>
          </div>
        </GoldCard>
        
        <GoldCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Zap className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{gamificationStats.totalXpFromBadges.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">XP from Badges</div>
            </div>
          </div>
        </GoldCard>
        
        <GoldCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Flame className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{streakDays}</div>
              <div className="text-xs text-muted-foreground">Day Streak</div>
            </div>
          </div>
        </GoldCard>
        
        <GoldCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Target className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{gamificationStats.completionRate.toFixed(1)}%</div>
              <div className="text-xs text-muted-foreground">Completion</div>
            </div>
          </div>
        </GoldCard>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Progress & Recent Achievements */}
        <div className="space-y-6">
          <GoldCard>
            <GoldCardHeader>
              <GoldCardTitle className="flex items-center gap-2">
                <Crown className="h-5 w-5" />
                Rank & Progress
              </GoldCardTitle>
            </GoldCardHeader>
            <GoldCardContent className="space-y-6">
              <div className="flex flex-col items-center gap-3 py-4">
                <RankBadge rank={currentRank} size="lg" />
                <div className="text-center">
                  <div className="text-sm font-semibold">{currentRank.name}</div>
                  <div className="text-xs text-muted-foreground">Current Rank</div>
                </div>
              </div>
              
              <XpProgress 
                currentXp={currentXp} 
                currentRank={currentRank} 
                nextRank={nextRank} 
                progress={progress} 
              />
              
              <div className="pt-4 border-t">
                <div className="flex justify-between text-sm mb-2">
                  <span>Total XP</span>
                  <span className="font-bold">{currentXp.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Next Rank</span>
                  <span className="font-bold">{nextRank?.name || "MAX"}</span>
                </div>
              </div>
            </GoldCardContent>
          </GoldCard>

          <GoldCard>
            <GoldCardHeader>
              <GoldCardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Achievements
              </GoldCardTitle>
            </GoldCardHeader>
            <GoldCardContent>
              <div className="space-y-3">
                {recentAchievements.length > 0 ? (
                  recentAchievements.map((badge) => (
                    <div key={badge.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                      <div className="text-xl">{badge.icon}</div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{badge.name}</div>
                        <div className="text-xs text-muted-foreground">{badge.category}</div>
                      </div>
                      <UIBadge variant="outline" className="text-xs">
                        +{badge.xpReward} XP
                      </UIBadge>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <Shield className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">No recent achievements</p>
                  </div>
                )}
              </div>
            </GoldCardContent>
          </GoldCard>
        </div>

        {/* Middle Column - Challenges and Charts */}
        <div className="lg:col-span-2 space-y-6">
          <DailyChallenges />
          
          <Tabs defaultValue="overview" className="w-full">
            <GoldCard>
              <GoldCardHeader>
                <div className="flex items-center justify-between">
                  <GoldCardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Analytics & Progress
                  </GoldCardTitle>
                  <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="badges">Badges</TabsTrigger>
                    <TabsTrigger value="platforms">Platforms</TabsTrigger>
                    <TabsTrigger value="history">History</TabsTrigger>
                  </TabsList>
                </div>
              </GoldCardHeader>
              <GoldCardContent>
                <TabsContent value="overview" className="mt-0">
                  <div className="space-y-6">
                    <EngagementChart />
                    
                    <div className="grid grid-cols-2 gap-6">
                      {/* Rarity Breakdown */}
                      <div>
                        <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                          <Gem className="h-4 w-4" />
                          Rarity Breakdown
                        </h4>
                        <div className="space-y-2">
                          {[
                            { name: 'Mythic', count: gamificationStats.mythicBadges, color: '#ef4444' },
                            { name: 'Legendary', count: gamificationStats.legendaryBadges, color: '#f59e0b' },
                            { name: 'Epic', count: gamificationStats.epicBadges, color: '#8b5cf6' },
                            { name: 'Rare', count: gamificationStats.rareBadges, color: '#3b82f6' },
                            { name: 'Common', count: gamificationStats.commonBadges, color: '#6b7280' }
                          ].map(({ name, count }) => (
                            <div key={name} className="flex items-center gap-2">
                              <div 
                                className={getRarityClass(count, name)}
                              />
                              <span className="text-sm flex-1">{name}</span>
                              <UIBadge variant="outline" className="text-xs">
                                {count}
                              </UIBadge>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Category Breakdown */}
                      <div>
                        <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                          <BarChart3 className="h-4 w-4" />
                          Category Progress
                        </h4>
                        <div className="space-y-2">
                          {[
                            { name: 'Milestone', count: gamificationStats.milestoneBadges, icon: <Trophy className="h-3 w-3" /> },
                            { name: 'Engagement', count: gamificationStats.engagementBadges, icon: <Heart className="h-3 w-3" /> },
                            { name: 'Growth', count: gamificationStats.growthBadges, icon: <TrendingUp className="h-3 w-3" /> },
                            { name: 'Consistency', count: gamificationStats.consistencyBadges, icon: <Calendar className="h-3 w-3" /> },
                            { name: 'Special', count: gamificationStats.specialBadges, icon: <Sparkles className="h-3 w-3" /> },
                            { name: 'Micro', count: gamificationStats.microBadges, icon: <Star className="h-3 w-3" /> }
                          ].map(({ name, count, icon }) => (
                            <div key={name} className="flex items-center gap-2">
                              {icon}
                              <span className="text-sm flex-1">{name}</span>
                              <UIBadge variant="outline" className="text-xs">
                                {count}
                              </UIBadge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="badges" className="mt-0">
                  <div className="space-y-6">
                    <div className="text-center">
                      <p className="text-muted-foreground text-sm mb-4">
                        You've earned {earnedBadges.length} out of {badges.length} badges
                      </p>
                      <div className="w-full max-w-md mx-auto">
                        <Progress value={gamificationStats.completionRate} className="h-2" />
                        <p className="text-xs text-muted-foreground mt-1">
                          {gamificationStats.completionRate.toFixed(1)}% Complete
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {badges.map((badge) => (
                        <AchievementBadge key={badge.id} badge={badge} size="sm" />
                      ))}
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="platforms" className="mt-0">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Connected Platforms</h3>
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {connections.map(platform => (
                          <PlatformCard 
                            key={platform.name}
                            platform={platform.name} 
                            followers={platform.followers ? parseFloat(platform.followers.replace('K', '')) * 1000 : undefined}
                            engagement={platform.engagement}
                            isConnected={platform.connected}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Platform Breakdown</h3>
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
                      </div>
                    </div>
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
              </GoldCardContent>
            </GoldCard>
          </Tabs>
        </div>
      </div>

      {/* Achievement Progress Goals */}
      <GoldCard>
        <GoldCardHeader>
          <GoldCardTitle className="text-lg">Current Goals & Progress</GoldCardTitle>
          <GoldCardDescription>Track your progress towards major milestones</GoldCardDescription>
        </GoldCardHeader>
        <GoldCardContent className="space-y-4">
          {/* Platform Connection Progress */}
          {connectedPlatforms.length < 5 && (
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Connect 5 platforms</span>
                <span className="text-sm font-medium">{connectedPlatforms.length}/5</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-omni-purple h-2.5 rounded-full transition-all duration-300 platform-progress" 
                  data-platform-count={connectedPlatforms.length}
                ></div>
              </div>
            </div>
          )}
          
          {/* Followers Progress */}
          {totalFollowers < 250000 && (
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Reach 250K total followers</span>
                <span className="text-sm font-medium">{(totalFollowers / 1000).toFixed(1)}K/250K</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-omni-teal h-2.5 rounded-full transition-all duration-300 followers-progress" 
                  data-followers-progress={followersProgressValue}
                ></div>
              </div>
            </div>
          )}
          
          {/* Engagement Progress */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">Maintain 4%+ engagement for 30 days</span>
              <span className="text-sm font-medium">12/30 days</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
              <div 
                className="bg-omni-orange h-2.5 rounded-full transition-all duration-300 w-2/5"
              ></div>
            </div>
          </div>
          
          {/* Badge Completion Progress */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">Complete all badge collections</span>
              <span className="text-sm font-medium">{earnedBadges.length}/{badges.length}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
              <div 
                className={`bg-green-500 h-2.5 rounded-full transition-all duration-300 badge-progress ${getBadgeProgressClass(badgeProgressValue)}`}
              ></div>
            </div>
          </div>
        </GoldCardContent>
      </GoldCard>
    </div>
  );
}

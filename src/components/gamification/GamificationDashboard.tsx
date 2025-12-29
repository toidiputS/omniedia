import React, { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge as UIBadge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUserProgress, Badge } from "@/hooks/useUserProgress";
import AchievementBadge from "@/components/gamification/AchievementBadge";
import DailyChallenges from "@/components/gamification/DailyChallenges";
import XpProgress from "@/components/gamification/XpProgress";
import RankBadge from "@/components/gamification/RankBadge";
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
  Heart
} from "lucide-react";

export default function GamificationDashboard() {
  const { 
    currentXp, 
    currentRank, 
    nextRank, 
    progress, 
    badges, 
    earnedBadges,
    streakDays
  } = useUserProgress();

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

  // Upcoming challenges preview
  const upcomingChallenges = useMemo(() => {
    return [
      { icon: <Flame className="h-4 w-4" />, title: "Weekly Streak", progress: 85, total: 100, reward: "300 XP" },
      { icon: <Target className="h-4 w-4" />, title: "Follower Growth", progress: 65, total: 100, reward: "400 XP" },
      { icon: <Eye className="h-4 w-4" />, title: "View Milestone", progress: 45, total: 100, reward: "500 XP" },
      { icon: <Heart className="h-4 w-4" />, title: "Engagement Goal", progress: 30, total: 100, reward: "250 XP" }
    ];
  }, []);

  const getRarityClass = (count: number, colorName: string) => {
    if (count === 0) return 'bg-transparent border border-gray-300';
    
    const colorMap: Record<string, string> = {
      '#ef4444': 'bg-red-500',
      '#f59e0b': 'bg-amber-500', 
      '#8b5cf6': 'bg-violet-500',
      '#3b82f6': 'bg-blue-500',
      '#6b7280': 'bg-gray-500'
    };
    
    return colorMap[colorName] || 'bg-gray-500';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
          <Trophy className="h-8 w-8 text-amber-500" />
          Gamification Hub
        </h1>
        <p className="text-muted-foreground">
          Track your progress, complete challenges, and dominate the social media arena
        </p>
      </div>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Trophy className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{earnedBadges.length}</div>
              <div className="text-xs text-muted-foreground">Badges Earned</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Zap className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{gamificationStats.totalXpFromBadges.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">XP from Badges</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Flame className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{streakDays}</div>
              <div className="text-xs text-muted-foreground">Day Streak</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Target className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{gamificationStats.completionRate.toFixed(1)}%</div>
              <div className="text-xs text-muted-foreground">Completion</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Progress & Rank */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="h-5 w-5" />
                Rank & Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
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
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>
        </div>

        {/* Middle Column - Challenges */}
        <div className="lg:col-span-2 space-y-6">
          <DailyChallenges />
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Progress Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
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
                    ].map(({ name, count, color }) => (
                      <div key={name} className="flex items-center gap-2">
                        <div 
                          className={`w-3 h-3 rounded-full ${getRarityClass(count, color)}`}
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
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

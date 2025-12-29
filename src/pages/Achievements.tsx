
import React, { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AchievementBadge from "@/components/gamification/AchievementBadge";
import XpProgress from "@/components/gamification/XpProgress";
import RankBadge from "@/components/gamification/RankBadge";
import { useUserProgress, Badge } from "@/hooks/useUserProgress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge as UIBadge } from "@/components/ui/badge";
import { 
  Trophy, 
  Star, 
  Shield, 
  Crown, 
  Sparkles, 
  Gem, 
  Flame,
  Target,
  TrendingUp,
  Calendar,
  Zap
} from "lucide-react";

export default function Achievements() {
  const { 
    currentXp, 
    currentRank, 
    nextRank, 
    progress, 
    badges, 
    earnedBadges,
    streakDays
  } = useUserProgress();

  // Group badges by category
  const badgesByCategory = useMemo(() => {
    const categories = {
      milestone: badges.filter(b => b.category === 'milestone'),
      engagement: badges.filter(b => b.category === 'engagement'),
      growth: badges.filter(b => b.category === 'growth'),
      consistency: badges.filter(b => b.category === 'consistency'),
      special: badges.filter(b => b.category === 'special'),
      micro: badges.filter(b => b.category === 'micro'),
      legendary: badges.filter(b => b.category === 'legendary')
    };
    return categories;
  }, [badges]);

  // Group badges by rarity
  const badgesByRarity = useMemo(() => {
    const rarities = {
      common: badges.filter(b => b.rarity === 'common'),
      rare: badges.filter(b => b.rarity === 'rare'),
      epic: badges.filter(b => b.rarity === 'epic'),
      legendary: badges.filter(b => b.rarity === 'legendary'),
      mythic: badges.filter(b => b.rarity === 'mythic')
    };
    return rarities;
  }, [badges]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'milestone': return <Trophy className="h-4 w-4" />;
      case 'engagement': return <Flame className="h-4 w-4" />;
      case 'growth': return <TrendingUp className="h-4 w-4" />;
      case 'consistency': return <Calendar className="h-4 w-4" />;
      case 'special': return <Sparkles className="h-4 w-4" />;
      case 'micro': return <Gem className="h-4 w-4" />;
      case 'legendary': return <Crown className="h-4 w-4" />;
      default: return <Star className="h-4 w-4" />;
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'rare': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'epic': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'legendary': return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'mythic': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const totalXpEarned = earnedBadges.reduce((sum, badge) => sum + badge.xpReward, 0);
  const completionRate = (earnedBadges.length / badges.length) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Achievements & Badges</h1>
        <p className="text-muted-foreground">
          Track your progress, earn badges, and level up your social media dominance
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Arena Status
            </CardTitle>
            <CardDescription>Your current rank and experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center gap-3 py-4">
              <RankBadge rank={currentRank} size="lg" />
              <div className="text-center">
                <div className="text-sm text-muted-foreground mt-1">Current Rank</div>
              </div>
            </div>
            
            <XpProgress 
              currentXp={currentXp} 
              currentRank={currentRank} 
              nextRank={nextRank} 
              progress={progress} 
            />
            
            <div className="pt-4 border-t">
              <div className="text-sm font-medium mb-2 flex items-center gap-2">
                <Flame className="h-4 w-4" />
                Login Streak
              </div>
              <div className="flex items-center gap-2">
                <div className="badge-base from-omni-purple to-omni-orange">
                  <div className="badge-inner">
                    <span className="font-bold text-xl score-gradient">{streakDays}</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm">days in a row</div>
                  <div className="text-xs text-muted-foreground">
                    {7 - (streakDays % 7)} days until next streak bonus
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t">
              <div className="flex justify-between mb-2">
                <div className="text-sm font-medium">Badges Earned</div>
                <div className="text-sm text-muted-foreground">
                  {earnedBadges.length}/{badges.length}
                </div>
              </div>
              <Progress value={completionRate} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">{completionRate.toFixed(1)}% Complete</p>
            </div>

            <div className="pt-4 border-t">
              <div className="text-sm font-medium mb-2 flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Total XP Earned
              </div>
              <div className="text-2xl font-bold text-gradient bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {totalXpEarned.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">From badges</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Badge Collection
                </CardTitle>
                <CardDescription>
                  Complete specific actions to earn badges and XP rewards
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <UIBadge variant="outline" className="text-xs">
                  {earnedBadges.length} Earned
                </UIBadge>
                <UIBadge variant="outline" className="text-xs">
                  {badges.length - earnedBadges.length} Locked
                </UIBadge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all" className="text-xs">All Badges</TabsTrigger>
                <TabsTrigger value="categories" className="text-xs">Categories</TabsTrigger>
                <TabsTrigger value="rarity" className="text-xs">Rarity</TabsTrigger>
                <TabsTrigger value="earned" className="text-xs">Earned Only</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {badges.map((badge) => (
                    <AchievementBadge key={badge.id} badge={badge} size="sm" />
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="categories" className="mt-6">
                <div className="space-y-8">
                  {Object.entries(badgesByCategory).map(([category, categoryBadges]) => (
                    <div key={category}>
                      <div className="flex items-center gap-2 mb-4">
                        {getCategoryIcon(category)}
                        <h3 className="text-lg font-semibold capitalize">{category}</h3>
                        <UIBadge variant="secondary" className="text-xs">
                          {categoryBadges.filter(b => b.earned).length}/{categoryBadges.length}
                        </UIBadge>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {categoryBadges.map((badge) => (
                          <AchievementBadge key={badge.id} badge={badge} size="sm" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="rarity" className="mt-6">
                <div className="space-y-8">
                  {Object.entries(badgesByRarity).map(([rarity, rarityBadges]) => (
                    <div key={rarity}>
                      <div className="flex items-center gap-2 mb-4">
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRarityColor(rarity)}`}>
                          {rarity.toUpperCase()}
                        </div>
                        <UIBadge variant="secondary" className="text-xs">
                          {rarityBadges.filter(b => b.earned).length}/{rarityBadges.length}
                        </UIBadge>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {rarityBadges.map((badge) => (
                          <AchievementBadge key={badge.id} badge={badge} size="sm" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="earned" className="mt-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {earnedBadges.map((badge) => (
                    <AchievementBadge key={badge.id} badge={badge} size="sm" showProgress={true} />
                  ))}
                </div>
                {earnedBadges.length === 0 && (
                  <div className="text-center py-12">
                    <Shield className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Badges Earned Yet</h3>
                    <p className="text-muted-foreground">Start completing challenges and activities to earn your first badges!</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

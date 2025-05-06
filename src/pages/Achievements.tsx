
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AchievementBadge from "@/components/gamification/AchievementBadge";
import XpProgress from "@/components/gamification/XpProgress";
import RankBadge from "@/components/gamification/RankBadge";
import { useUserProgress } from "@/hooks/useUserProgress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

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
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Achievements</h1>
        <p className="text-muted-foreground">
          Track your progress, earn badges, and level up your Arena rank
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Arena Status</CardTitle>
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
              <div className="text-sm font-medium mb-2">Login Streak</div>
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
              <Progress value={(earnedBadges.length / badges.length) * 100} className="h-1.5" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Badges & Achievements</CardTitle>
            <CardDescription>
              Complete specific actions to earn badges and XP rewards
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">All Badges</TabsTrigger>
                <TabsTrigger value="earned">Earned ({earnedBadges.length})</TabsTrigger>
                <TabsTrigger value="locked">Locked ({badges.length - earnedBadges.length})</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-0">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4">
                  {badges.map((badge) => (
                    <AchievementBadge key={badge.id} badge={badge} />
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="earned" className="mt-0">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4">
                  {earnedBadges.map((badge) => (
                    <AchievementBadge key={badge.id} badge={badge} />
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="locked" className="mt-0">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4">
                  {badges.filter(b => !b.earned).map((badge) => (
                    <AchievementBadge key={badge.id} badge={badge} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, TrendingUp, Users, Award, Star, Share } from "lucide-react";
import { useUserProgress } from "@/hooks/useUserProgress";
import { Button } from "@/components/ui/button";

interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  total: number;
  xpReward: number;
  completed: boolean;
  icon: React.ReactNode;
}

export default function Challenges() {
  const { currentXp, currentRank, nextRank } = useUserProgress();
  
  const dailyChallenges: Challenge[] = [
    {
      id: "daily-login",
      title: "Daily Login",
      description: "Log into the app today",
      progress: 1,
      total: 1,
      xpReward: 25,
      completed: true,
      icon: <Calendar className="h-4 w-4" />
    },
    {
      id: "gain-views",
      title: "Get Noticed",
      description: "Gain 100+ new views today across all platforms",
      progress: 87,
      total: 100,
      xpReward: 50,
      completed: false,
      icon: <Users className="h-4 w-4" />
    },
    {
      id: "improve-gss",
      title: "Score Booster",
      description: "Increase your GSS by 10+ points today",
      progress: 6,
      total: 10,
      xpReward: 100,
      completed: false,
      icon: <TrendingUp className="h-4 w-4" />
    }
  ];
  
  const weeklyChallenges: Challenge[] = [
    {
      id: "weekly-xp",
      title: "XP Hunter",
      description: "Earn 500 Arena XP this week",
      progress: 350,
      total: 500,
      xpReward: 200,
      completed: false,
      icon: <Award className="h-4 w-4" />
    },
    {
      id: "weekly-followers",
      title: "Follower Growth",
      description: "Gain 200+ new followers across all platforms this week",
      progress: 162,
      total: 200,
      xpReward: 150,
      completed: false,
      icon: <Users className="h-4 w-4" />
    },
    {
      id: "weekly-engagement",
      title: "Engagement Master",
      description: "Maintain a 3.5%+ average engagement rate this week",
      progress: 3.8,
      total: 3.5,
      xpReward: 300,
      completed: true,
      icon: <Star className="h-4 w-4" />
    },
    {
      id: "weekly-content",
      title: "Content Creator",
      description: "Post at least 3 times across your platforms this week",
      progress: 2,
      total: 3,
      xpReward: 150,
      completed: false,
      icon: <Share className="h-4 w-4" />
    }
  ];
  
  const monthlyChallenges: Challenge[] = [
    {
      id: "monthly-rank-up",
      title: "Level Up",
      description: "Reach the next Arena Rank",
      progress: 78,
      total: 100,
      xpReward: 500,
      completed: false,
      icon: <Award className="h-4 w-4" />
    },
    {
      id: "monthly-top-20",
      title: "Top Performer",
      description: "Finish in the Top 20% of the Global Leaderboard",
      progress: 22,
      total: 20,
      xpReward: 1000,
      completed: false,
      icon: <TrendingUp className="h-4 w-4" />
    },
    {
      id: "monthly-challenges",
      title: "Challenge Enthusiast",
      description: "Complete 10 weekly challenges this month",
      progress: 7,
      total: 10,
      xpReward: 750,
      completed: false,
      icon: <Calendar className="h-4 w-4" />
    }
  ];
  
  const ChallengeItem = ({ challenge }: { challenge: Challenge }) => (
    <Card key={challenge.id} className={challenge.completed ? "border-green-500/20" : ""}>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full ${challenge.completed ? "bg-green-500/10 text-green-500" : "bg-muted"}`}>
              {challenge.icon}
            </div>
            <div>
              <h3 className="font-semibold text-sm">{challenge.title}</h3>
              <p className="text-xs text-muted-foreground">{challenge.description}</p>
            </div>
          </div>
          <Badge variant="outline" className={challenge.completed ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}>
            +{challenge.xpReward} XP
          </Badge>
        </div>
        
        <div className="space-y-1">
          <Progress 
            value={(challenge.progress / challenge.total) * 100} 
            className="h-1.5" 
            indicatorClassName={challenge.completed ? "bg-green-500" : undefined}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{challenge.completed ? "Completed!" : `${challenge.progress}/${challenge.total}`}</span>
            <span>{Math.floor((challenge.progress / challenge.total) * 100)}%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Challenges</h1>
        <p className="text-muted-foreground">
          Complete challenges to earn XP and level up your Arena rank
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 md:row-span-2">
          <CardHeader>
            <CardTitle>Arena Challenges</CardTitle>
            <CardDescription>
              Complete daily, weekly, and monthly challenges to earn XP
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="daily" className="space-y-4">
              <TabsList>
                <TabsTrigger value="daily">Daily</TabsTrigger>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
              </TabsList>
              
              <TabsContent value="daily" className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-semibold">Daily Challenges</h2>
                    <p className="text-sm text-muted-foreground">Resets at midnight</p>
                  </div>
                  <div>
                    <Badge variant="outline" className="bg-muted/50">
                      {dailyChallenges.filter(c => c.completed).length}/{dailyChallenges.length} Completed
                    </Badge>
                  </div>
                </div>
                
                <div className="grid gap-4">
                  {dailyChallenges.map(challenge => (
                    <ChallengeItem key={challenge.id} challenge={challenge} />
                  ))}
                </div>
                
                {dailyChallenges.filter(c => c.completed).length === dailyChallenges.length && (
                  <div className="bg-green-500/10 border border-green-500/20 text-green-500 p-4 rounded-lg text-center">
                    <p className="font-semibold">All daily challenges completed!</p>
                    <p className="text-sm">You've earned {dailyChallenges.reduce((sum, c) => sum + c.xpReward, 0)} XP today</p>
                    <Button size="sm" variant="outline" className="mt-2 border-green-500/20 text-green-500 hover:text-green-600 hover:border-green-500/30">
                      Claim 50 XP Bonus
                    </Button>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="weekly" className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-semibold">Weekly Challenges</h2>
                    <p className="text-sm text-muted-foreground">Resets on Sunday</p>
                  </div>
                  <div>
                    <Badge variant="outline" className="bg-muted/50">
                      {weeklyChallenges.filter(c => c.completed).length}/{weeklyChallenges.length} Completed
                    </Badge>
                  </div>
                </div>
                
                <div className="grid gap-4">
                  {weeklyChallenges.map(challenge => (
                    <ChallengeItem key={challenge.id} challenge={challenge} />
                  ))}
                </div>
                
                <div className="bg-muted/50 border p-4 rounded-lg text-center">
                  <p className="font-semibold">Complete all weekly challenges for a bonus!</p>
                  <p className="text-sm text-muted-foreground">250 XP bonus when you finish all weekly challenges</p>
                </div>
              </TabsContent>
              
              <TabsContent value="monthly" className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-lg font-semibold">Monthly Challenges</h2>
                    <p className="text-sm text-muted-foreground">Resets at the end of the month</p>
                  </div>
                  <div>
                    <Badge variant="outline" className="bg-muted/50">
                      {monthlyChallenges.filter(c => c.completed).length}/{monthlyChallenges.length} Completed
                    </Badge>
                  </div>
                </div>
                
                <div className="grid gap-4">
                  {monthlyChallenges.map(challenge => (
                    <ChallengeItem key={challenge.id} challenge={challenge} />
                  ))}
                </div>
                
                <div className="bg-muted/50 border p-4 rounded-lg text-center">
                  <p className="font-semibold">Monthly Challenge Champion</p>
                  <p className="text-sm text-muted-foreground">Complete all monthly challenges to earn a special badge and 1,000 XP bonus</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Your Arena Status</CardTitle>
            <CardDescription>Current rank and progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center gap-3 py-2">
              <div className="badge-base from-omni-purple to-omni-orange">
                <div className="badge-inner">
                  <span className="font-bold text-xl score-gradient">{currentXp}</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium">Current XP</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <div className="text-sm font-medium">{currentRank.name}</div>
                {nextRank && <div className="text-sm text-muted-foreground">{nextRank.name}</div>}
              </div>
              <Progress value={nextRank ? ((currentXp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100 : 100} className="h-2" />
              {nextRank && (
                <div className="text-sm text-right text-muted-foreground">
                  {nextRank.minXp - currentXp} XP needed
                </div>
              )}
            </div>
            
            <div className="border-t pt-4">
              <div className="text-sm font-medium mb-2">XP Summary</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Today's XP earned:</span>
                  <span>75 XP</span>
                </div>
                <div className="flex justify-between">
                  <span>This week:</span>
                  <span>350 XP</span>
                </div>
                <div className="flex justify-between">
                  <span>This month:</span>
                  <span>1,250 XP</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Challenge Rewards</CardTitle>
            <CardDescription>Unlock special perks by completing challenges</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center p-3 border rounded-lg bg-muted/50">
                <div className="text-2xl mb-2">🏆</div>
                <div className="text-center">
                  <p className="text-xs font-medium">Arena Badge</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center p-3 border rounded-lg bg-muted/50">
                <div className="text-2xl mb-2">⚡</div>
                <div className="text-center">
                  <p className="text-xs font-medium">XP Boosts</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center p-3 border rounded-lg bg-muted/50">
                <div className="text-2xl mb-2">✨</div>
                <div className="text-center">
                  <p className="text-xs font-medium">Profile Flair</p>
                </div>
              </div>
            </div>
            
            <div className="pt-2">
              <p className="text-sm text-muted-foreground">Complete challenge streaks to unlock additional rewards and bonuses for your Arena profile.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

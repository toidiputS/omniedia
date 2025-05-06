
import React from "react";
import ScoreCard from "@/components/dashboard/ScoreCard";
import PlatformCard from "@/components/dashboard/PlatformCard";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import EngagementChart from "@/components/dashboard/EngagementChart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import XpProgress from "@/components/gamification/XpProgress";
import RankBadge from "@/components/gamification/RankBadge";
import DailyChallenges from "@/components/gamification/DailyChallenges";
import { useUserProgress } from "@/hooks/useUserProgress";

export default function Dashboard() {
  const { currentXp, currentRank, nextRank, progress } = useUserProgress();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Your universal social media analytics
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <ScoreCard 
          title="Global Social Score" 
          score="745" 
          trend={5} 
          isMain 
        />
        <ScoreCard 
          title="Total Followers" 
          score="214.5K" 
          trend={2.3}
        />
        <ScoreCard 
          title="Avg. Engagement Rate" 
          score="3.8%" 
          trend={-0.5}
        />
        <ScoreCard 
          title="Content Views" 
          score="1.2M" 
          trend={12}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-lg">Arena Progress</CardTitle>
                  <CardDescription>Level up by earning XP through achievements and challenges</CardDescription>
                </div>
                <RankBadge rank={currentRank} />
              </div>
            </CardHeader>
            <CardContent>
              <XpProgress 
                currentXp={currentXp} 
                currentRank={currentRank} 
                nextRank={nextRank} 
                progress={progress} 
              />
            </CardContent>
          </Card>
        </div>
        <div>
          <DailyChallenges />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <EngagementChart />
        </div>
        <ActivityFeed />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Connected Platforms</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <PlatformCard 
            platform="Instagram" 
            followers={102500} 
            engagement={4.8} 
            isConnected={true}
          />
          <PlatformCard 
            platform="YouTube" 
            followers={75300} 
            engagement={3.2} 
            isConnected={true}
          />
          <PlatformCard 
            platform="Twitter" 
            followers={36700} 
            engagement={2.1} 
            isConnected={true}
          />
          <PlatformCard 
            platform="Facebook" 
            isConnected={false}
          />
          <PlatformCard 
            platform="LinkedIn" 
            isConnected={false}
          />
          <PlatformCard 
            platform="Twitch" 
            isConnected={false}
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Achievement Progress</CardTitle>
          <CardDescription>Complete tasks to earn badges and level up</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">Connect 5 platforms</span>
              <span className="text-sm font-medium">3/5</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5">
              <div className="bg-omni-purple h-2.5 rounded-full" style={{ width: "60%" }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">Reach 250K total followers</span>
              <span className="text-sm font-medium">214.5K/250K</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5">
              <div className="bg-omni-teal h-2.5 rounded-full" style={{ width: "85%" }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">Maintain 4%+ engagement for 30 days</span>
              <span className="text-sm font-medium">12/30 days</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5">
              <div className="bg-omni-orange h-2.5 rounded-full" style={{ width: "40%" }}></div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

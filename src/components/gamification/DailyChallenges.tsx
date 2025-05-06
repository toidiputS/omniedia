
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Calendar, TrendingUp, Users } from "lucide-react";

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

const challenges: Challenge[] = [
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

export default function DailyChallenges() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Daily Challenges</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {challenges.map((challenge) => (
          <div key={challenge.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-muted rounded-full p-1.5">
                  {challenge.icon}
                </div>
                <div>
                  <div className="text-sm font-medium">{challenge.title}</div>
                  <div className="text-xs text-muted-foreground">{challenge.description}</div>
                </div>
              </div>
              <Badge variant="outline" className={challenge.completed ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}>
                +{challenge.xpReward} XP
              </Badge>
            </div>
            <div>
              <Progress 
                value={(challenge.progress / challenge.total) * 100} 
                className="h-1.5" 
                indicatorClassName={challenge.completed ? "bg-green-500" : undefined}
              />
              <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                <span>{challenge.completed ? "Completed!" : `${challenge.progress}/${challenge.total}`}</span>
                <span>{Math.floor((challenge.progress / challenge.total) * 100)}%</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

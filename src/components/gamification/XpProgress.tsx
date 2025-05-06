
import React from "react";
import { Progress } from "@/components/ui/progress";
import { Rank } from "@/hooks/useUserProgress";

interface XpProgressProps {
  currentXp: number;
  currentRank: Rank;
  nextRank: Rank | null;
  progress: number;
}

export default function XpProgress({ 
  currentXp, 
  currentRank, 
  nextRank,
  progress 
}: XpProgressProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg score-gradient">{currentXp}</span>
          <span className="text-sm text-muted-foreground">Arena XP</span>
        </div>
        {nextRank && (
          <div className="text-sm text-muted-foreground">
            {Math.floor(progress)}% to {nextRank.name}
          </div>
        )}
      </div>
      <Progress 
        value={progress} 
        className="h-2" 
        indicatorClassName="bg-gradient-to-r from-omni-purple to-omni-orange" 
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{currentRank.name}</span>
        {nextRank ? (
          <span>{nextRank.name} ({nextRank.minXp - currentXp} XP needed)</span>
        ) : (
          <span>Max Rank</span>
        )}
      </div>
    </div>
  );
}

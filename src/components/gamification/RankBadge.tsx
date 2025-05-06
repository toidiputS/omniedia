
import React from "react";
import { Rank } from "@/hooks/useUserProgress";
import { cn } from "@/lib/utils";

interface RankBadgeProps {
  rank: Rank;
  size?: "sm" | "md" | "lg";
  showName?: boolean;
  className?: string;
}

export default function RankBadge({ 
  rank, 
  size = "md", 
  showName = true,
  className
}: RankBadgeProps) {
  const sizeClasses = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1.5",
    lg: "text-base px-4 py-2"
  };
  
  return (
    <div className={cn(
      "flex items-center gap-2 rounded-full border",
      sizeClasses[size],
      rank.color,
      className
    )}>
      <div className="flex items-center justify-center">
        {rank.name === "Spectator" && "🔍"}
        {rank.name === "Rookie Analyst" && "📊"}
        {rank.name === "Contender" && "🥉"}
        {rank.name === "Stat Gladiator" && "⚔️"}
        {rank.name === "Arena Champion" && "🏆"}
        {rank.name === "Social Legend" && "👑"}
      </div>
      {showName && <span className="font-medium">{rank.name}</span>}
    </div>
  );
}

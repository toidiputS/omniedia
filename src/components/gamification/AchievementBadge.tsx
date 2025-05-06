
import React from "react";
import { Badge } from "@/hooks/useUserProgress";
import { Badge as UIBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface AchievementBadgeProps {
  badge: Badge;
  size?: "sm" | "md" | "lg";
  showTooltip?: boolean;
  className?: string;
}

export default function AchievementBadge({ 
  badge, 
  size = "md", 
  showTooltip = true,
  className
}: AchievementBadgeProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl"
  };
  
  const Badge = (
    <div className={cn(
      "flex flex-col items-center justify-center p-3 rounded-lg border",
      !badge.earned && "opacity-40 grayscale",
      className
    )}>
      <div className={cn("mb-2", sizeClasses[size])}>
        {badge.icon}
      </div>
      <div className="text-center">
        <div className="font-semibold text-sm">{badge.name}</div>
        <div className="text-xs text-muted-foreground mt-1">{badge.description}</div>
      </div>
      {badge.earned ? (
        <UIBadge variant="outline" className="mt-2">Earned</UIBadge>
      ) : (
        <UIBadge variant="outline" className="mt-2 bg-muted/50">Locked</UIBadge>
      )}
      <div className="text-xs mt-1 text-muted-foreground">+{badge.xpReward} XP</div>
    </div>
  );
  
  if (showTooltip) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            {Badge}
          </TooltipTrigger>
          <TooltipContent>
            <p><strong>{badge.name}</strong></p>
            <p>{badge.description}</p>
            <p className="text-xs mt-1">{badge.earned ? "Earned" : "Not yet earned"}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }
  
  return Badge;
}


import React from "react";
import { Badge } from "@/hooks/useUserProgress";
import { Badge as UIBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import { 
  Star, 
  Shield, 
  Crown, 
  Sparkles, 
  Lock, 
  CheckCircle,
  Trophy,
  Gem,
  Flame
} from "lucide-react";

interface AchievementBadgeProps {
  badge: Badge;
  size?: "sm" | "md" | "lg";
  showTooltip?: boolean;
  className?: string;
  showProgress?: boolean;
}

export default function AchievementBadge({ 
  badge, 
  size = "md", 
  showTooltip = true,
  className,
  showProgress = false
}: AchievementBadgeProps) {
  const sizeClasses = {
    sm: { icon: "text-lg", padding: "p-2", title: "text-xs" },
    md: { icon: "text-2xl", padding: "p-3", title: "text-sm" },
    lg: { icon: "text-4xl", padding: "p-4", title: "text-base" }
  };
  
  const getRarityColors = (rarity: Badge['rarity']) => {
    switch (rarity) {
      case 'common': return 'from-gray-400 to-gray-600';
      case 'rare': return 'from-blue-400 to-blue-600';
      case 'epic': return 'from-purple-400 to-purple-600';
      case 'legendary': return 'from-amber-400 to-amber-600';
      case 'mythic': return 'from-red-400 to-red-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getRarityBorder = (rarity: Badge['rarity']) => {
    switch (rarity) {
      case 'common': return 'border-gray-400';
      case 'rare': return 'border-blue-400';
      case 'epic': return 'border-purple-400';
      case 'legendary': return 'border-amber-400';
      case 'mythic': return 'border-red-400';
      default: return 'border-gray-400';
    }
  };

  const getRarityIcon = (rarity: Badge['rarity']) => {
    switch (rarity) {
      case 'common': return <Star className="h-3 w-3" />;
      case 'rare': return <Shield className="h-3 w-3" />;
      case 'epic': return <Crown className="h-3 w-3" />;
      case 'legendary': return <Sparkles className="h-3 w-3" />;
      case 'mythic': return <Gem className="h-3 w-3" />;
      default: return <Star className="h-3 w-3" />;
    }
  };

  const getCategoryIcon = (category: Badge['category']) => {
    switch (category) {
      case 'milestone': return <Trophy className="h-4 w-4" />;
      case 'engagement': return <Flame className="h-4 w-4" />;
      case 'growth': return <Star className="h-4 w-4" />;
      case 'consistency': return <Shield className="h-4 w-4" />;
      case 'special': return <Sparkles className="h-4 w-4" />;
      case 'micro': return <Gem className="h-4 w-4" />;
      case 'legendary': return <Crown className="h-4 w-4" />;
      default: return <Trophy className="h-4 w-4" />;
    }
  };

  const BadgeComponent = (
    <div className={cn(
      "relative flex flex-col items-center justify-center rounded-lg border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg",
      sizeClasses[size].padding,
      !badge.earned && "opacity-40 grayscale scale-95",
      badge.earned && getRarityBorder(badge.rarity),
      className
    )}>
      {/* Rarity Glow Effect */}
      {badge.earned && (
        <div className={cn(
          "absolute inset-0 rounded-lg bg-gradient-to-br opacity-20 blur-sm",
          getRarityColors(badge.rarity)
        )} />
      )}
      
      {/* Badge Icon */}
      <div className={cn("relative mb-2", sizeClasses[size].icon)}>
        {badge.icon}
        {badge.earned && (
          <div className="absolute -top-1 -right-1">
            {getRarityIcon(badge.rarity)}
          </div>
        )}
      </div>
      
      {/* Badge Title */}
      <div className="text-center">
        <div className={cn("font-semibold", sizeClasses[size].title)}>
          {badge.name}
        </div>
        <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
          {badge.description}
        </div>
      </div>
      
      {/* Status Badge */}
      <div className="mt-2">
        {badge.earned ? (
          <UIBadge 
            variant="outline" 
            className={cn(
              "text-xs bg-green-50 border-green-200 text-green-700",
              getRarityColors(badge.rarity) && "text-white border-transparent"
            )}
          >
            <CheckCircle className="h-3 w-3 mr-1" />
            Earned
          </UIBadge>
        ) : (
          <UIBadge variant="outline" className="text-xs bg-muted/50">
            <Lock className="h-3 w-3 mr-1" />
            Locked
          </UIBadge>
        )}
      </div>
      
      {/* XP Reward */}
      <div className="text-xs mt-1 font-semibold text-muted-foreground">
        +{badge.xpReward} XP
      </div>

      {/* Progress Bar (if applicable) */}
      {showProgress && badge.progress !== undefined && badge.maxProgress && (
        <div className="w-full mt-2">
          <div className="flex justify-between text-xs mb-1">
            <span>Progress</span>
            <span>{badge.progress}/{badge.maxProgress}</span>
          </div>
          <Progress 
            value={(badge.progress / badge.maxProgress) * 100} 
            className="h-1" 
          />
        </div>
      )}
      
      {/* Category and Rarity Info */}
      <div className="flex items-center gap-2 mt-2">
        <UIBadge variant="secondary" className="text-xs">
          {getCategoryIcon(badge.category)}
          <span className="ml-1">{badge.category}</span>
        </UIBadge>
        <UIBadge variant="outline" className={cn("text-xs", getRarityBorder(badge.rarity))}>
          {badge.rarity}
        </UIBadge>
      </div>
    </div>
  );
  
  if (showTooltip) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            {BadgeComponent}
          </TooltipTrigger>
          <TooltipContent className="max-w-xs">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-lg">{badge.icon}</span>
                <p className="font-bold">{badge.name}</p>
                {getRarityIcon(badge.rarity)}
              </div>
              <p className="text-sm">{badge.description}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1">
                  {getCategoryIcon(badge.category)}
                  {badge.category}
                </span>
                <span className={cn("font-semibold", getRarityBorder(badge.rarity))}>
                  {badge.rarity}
                </span>
              </div>
              <p className="text-xs font-semibold">+{badge.xpReward} XP</p>
              {badge.progress !== undefined && badge.maxProgress && (
                <div className="text-xs">
                  <div className="flex justify-between">
                    <span>Progress</span>
                    <span>{badge.progress}/{badge.maxProgress}</span>
                  </div>
                  <Progress 
                    value={(badge.progress / badge.maxProgress) * 100} 
                    className="h-1 mt-1" 
                  />
                </div>
              )}
              <p className="text-xs text-muted-foreground">
                {badge.earned ? 
                  `✅ Earned${badge.unlockedAt ? ` on ${badge.unlockedAt}` : ''}` : 
                  "🔒 Not yet earned"
                }
              </p>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }
  
  return BadgeComponent;
}

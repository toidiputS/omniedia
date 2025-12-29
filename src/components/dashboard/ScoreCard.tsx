
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ScoreCardProps {
  title: string;
  score: string | number;
  description?: string;
  trend?: number;
  className?: string;
  isMain?: boolean;
}

export default function ScoreCard({ 
  title, 
  score, 
  description, 
  trend,
  className,
  isMain = false
}: ScoreCardProps) {
  return (
    <Card 
      className={cn(
        "transition-all duration-300 hover:shadow-md", 
        isMain && "border-2 border-omni-purple/50 dark:border-omni-purple/30",
        className
      )}
      glowVariant={isMain ? "gold" : "default"}
      glowDisabled={false}
    >
      <CardHeader className={cn(
        "pb-2", 
        isMain ? "space-y-0" : "space-y-0 py-3"
      )}>
        <CardTitle className={cn(
          "text-sm font-medium",
          isMain && "text-lg"
        )}>
          {title}
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="flex items-end justify-between">
        <div className="flex flex-col">
          <span className={cn(
            "font-bold tracking-tight",
            isMain ? "text-5xl score-gradient" : "text-3xl"
          )}>
            {score}
          </span>
          
          {trend !== undefined && (
            <div className="flex items-center space-x-1 mt-1 text-xs">
              {trend > 0 ? (
                <span className="text-green-500">↑ {trend}%</span>
              ) : trend < 0 ? (
                <span className="text-red-500">↓ {Math.abs(trend)}%</span>
              ) : (
                <span className="text-muted-foreground">↔ 0%</span>
              )}
              <span className="text-muted-foreground">vs last week</span>
            </div>
          )}
        </div>
        
        {isMain && (
          <div className="badge-base from-omni-purple to-omni-orange animate-pulse-glow">
            <div className="badge-inner">
              <span className="font-bold text-sm score-gradient">GSS</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

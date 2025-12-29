
import React from "react";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import { GoldCard, GoldCardContent, GoldCardHeader, GoldCardTitle } from "@/components/ui/gold-card";
import { Clock } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">History</h1>
        <p className="text-muted-foreground">
          View your activity history and past achievements
        </p>
      </div>

      {/* Activity Feed */}
      <GoldCard>
        <GoldCardHeader>
          <GoldCardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Activity History
          </GoldCardTitle>
        </GoldCardHeader>
        <GoldCardContent>
          <ActivityFeed />
        </GoldCardContent>
      </GoldCard>
    </div>
  );
}

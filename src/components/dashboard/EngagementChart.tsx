
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";

interface DataPoint {
  date: string;
  instagram?: number;
  youtube?: number;
  twitter?: number;
  facebook?: number;
  linkedin?: number;
  overall: number;
}

// Sample data - in a real app, this would come from an API
const data: DataPoint[] = [
  { date: "Jan", instagram: 4.2, youtube: 3.1, twitter: 2.5, facebook: 1.8, linkedin: 0.9, overall: 3.0 },
  { date: "Feb", instagram: 4.4, youtube: 3.2, twitter: 2.7, facebook: 1.9, linkedin: 1.1, overall: 3.1 },
  { date: "Mar", instagram: 4.5, youtube: 3.0, twitter: 2.8, facebook: 2.1, linkedin: 1.3, overall: 3.2 },
  { date: "Apr", instagram: 4.3, youtube: 3.3, twitter: 3.0, facebook: 2.3, linkedin: 1.5, overall: 3.3 },
  { date: "May", instagram: 4.7, youtube: 3.5, twitter: 2.9, facebook: 2.2, linkedin: 1.8, overall: 3.4 },
  { date: "Jun", instagram: 4.8, youtube: 3.8, twitter: 3.1, facebook: 2.4, linkedin: 1.7, overall: 3.6 },
  { date: "Jul", instagram: 5.0, youtube: 4.0, twitter: 3.3, facebook: 2.6, linkedin: 2.0, overall: 3.8 },
];

export default function EngagementChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Engagement Rate Over Time</CardTitle>
        <CardDescription>Percentage of followers engaging with your content</CardDescription>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 10,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--muted)" opacity={0.3} />
            <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} />
            <YAxis
              tickFormatter={(value) => `${value}%`}
              stroke="var(--muted-foreground)"
              fontSize={12}
              width={30}
            />
            <Tooltip 
              formatter={(value) => [`${value}%`, 'Engagement Rate']}
              contentStyle={{
                backgroundColor: 'var(--card)',
                borderColor: 'var(--border)',
                borderRadius: 'var(--radius)',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="instagram"
              stroke="#E1306C"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="youtube"
              stroke="#FF0000"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="twitter"
              stroke="#1DA1F2"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="overall"
              stroke="#7E69AB"
              strokeWidth={3}
              activeDot={{ r: 8 }}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

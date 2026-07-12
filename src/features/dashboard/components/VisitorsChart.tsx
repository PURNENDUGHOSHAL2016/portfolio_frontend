import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { month: "Jan", visitors: 120 },
  { month: "Feb", visitors: 210 },
  { month: "Mar", visitors: 320 },
  { month: "Apr", visitors: 430 },
  { month: "May", visitors: 390 },
  { month: "Jun", visitors: 510 },
]

export const VisitorsChart = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Visitors</CardTitle>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="visitors"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

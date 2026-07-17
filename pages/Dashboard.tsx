import { useMemo, useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import MetricCard from "../components/MetricCard"
import PageSectionHeader from "../components/PageSectionHeader"
export default function Dashboard() {
  const metrics = [
    { title: "Revenue", value: "$128,400", trend: 12.4 },
    { title: "Expenses", value: "$74,120", trend: -3.1 },
    { title: "Net Profit", value: "$54,280", trend: 8.9 },
    { title: "Cash Position", value: "$92,760", trend: 5.6 },
  ]
  const quickActions = ["Add Income", "Add Expense", "Create Invoice", "Connect Bank"]
  const [lastAction, setLastAction] = useState("No recent quick action")
  const [range, setRange] = useState("30D")

  const seriesByRange = {
    "7D": [
      { label: "Mon", value: 320 },
      { label: "Tue", value: 450 },
      { label: "Wed", value: 280 },
      { label: "Thu", value: 510 },
    ],
    "30D": [
      { label: "Week 1", value: 780 },
      { label: "Week 2", value: 920 },
      { label: "Week 3", value: 860 },
      { label: "Week 4", value: 1090 },
    ],
    "90D": [
      { label: "Month 1", value: 2500 },
      { label: "Month 2", value: 2840 },
      { label: "Month 3", value: 3010 },
    ],
  }

  const activeSeries = useMemo(() => seriesByRange[range] ?? seriesByRange["30D"], [range])

  const transactions = [
    { id: "t1", label: "Client payment · Acme", amount: 4800, status: "Cleared" },
    { id: "t2", label: "Software subscription", amount: 120, status: "Posted" },
    { id: "t3", label: "Payroll run", amount: 8400, status: "Pending" },
  ]

  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
        <section className="space-y-4">
          <PageSectionHeader
            title="Business Snapshot"
            description="Monitor your core financial metrics and jump into common actions."
            actionLabel="Export"
            onActionClick={() => setLastAction("Exported dashboard snapshot")}
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Dashboard", href: "/dashboard" },
            ]}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <MetricCard
                key={metric.title}
                title={metric.title}
                value={metric.value}
                trend={metric.trend}
                trendLabel={metric.trend > 0 ? "Up" : "Down"}
              />
            ))}
          </div>
          <Card className="shadow-sm">
            <CardContent className="flex flex-wrap gap-3 p-4">
              {quickActions.map((action) => (
                <Button key={action} variant="secondary" onClick={() => setLastAction(`${action} clicked`)}>
                  {action}
                </Button>
              ))}
              <p className="w-full text-sm text-muted-foreground">{lastAction}</p>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">Performance</h2>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.3fr_1fr]">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Cash Flow Trend</CardTitle>
                <Tabs value={range} onValueChange={setRange}>
                  <TabsList>
                    <TabsTrigger value="7D">7D</TabsTrigger>
                    <TabsTrigger value="30D">30D</TabsTrigger>
                    <TabsTrigger value="90D">90D</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activeSeries.map((point) => (
                    <div key={point.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">{point.label}</span>
                        <span className="font-medium text-foreground">${point.value.toLocaleString()}</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div className="h-2 rounded-full bg-primary" style={{ width: `${point.value / 20}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Description</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell>{row.label}</TableCell>
                        <TableCell>${row.amount.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{row.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}
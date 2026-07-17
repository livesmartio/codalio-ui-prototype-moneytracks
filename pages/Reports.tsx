

import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { Link } from "react-router-dom";

export default function Reports() {
    const [period, setPeriod] = useState("month")
    const [comparison, setComparison] = useState("previous_period")
    const [status, setStatus] = useState("Filters not applied")
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[
      { href: "/reports/profit-loss", title: "Profit & Loss", description: "Review income and expense performance." },
      { href: "/reports/balance-sheet", title: "Balance Sheet", description: "Track assets, liabilities, and equity." },
      { href: "/reports/cash-flow", title: "Cash Flow", description: "Understand operating and investing movements." },
      ].map((report) => (
      <Card key={report.href} className="shadow-sm">
      <CardHeader>
      <CardTitle>{report.title}</CardTitle>
      <CardDescription>{report.description}</CardDescription>
      </CardHeader>
      <CardContent>
      <Button asChild variant="secondary"><Link to={report.href}>Open report</Link></Button>
      </CardContent>
      </Card>
      ))}
      </div>
      <Card className="shadow-sm">
      <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
      <Tabs value={period} onValueChange={setPeriod}>
      <TabsList>
      <TabsTrigger value="month">This Month</TabsTrigger>
      <TabsTrigger value="quarter">Quarter</TabsTrigger>
      <TabsTrigger value="year">Year</TabsTrigger>
      </TabsList>
      </Tabs>
      <Select value={comparison} onValueChange={setComparison}>
      <SelectTrigger className="md:ml-3 md:max-w-[220px]"><SelectValue /></SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="previous_period">Previous Period</SelectItem>
      <SelectItem value="previous_year">Previous Year</SelectItem>
      </SelectContent>
      </Select>
      <Button className="md:ml-auto" onClick={() => setStatus(`Applied ${period} with ${comparison}`)}>Apply Filters</Button>
      <p className="text-xs text-muted-foreground">{status}</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
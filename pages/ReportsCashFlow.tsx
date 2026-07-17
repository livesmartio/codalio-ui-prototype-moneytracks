

import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export default function ReportsCashFlow() {
    const [view, setView] = useState("monthly")
    const summary = [
      { label: "Operating", value: "+$38,200" },
      { label: "Investing", value: "-$8,400" },
      { label: "Financing", value: "+$4,800" },
      { label: "Net Change", value: "+$34,600" },
    ]
    const flows = {
      monthly: [
        { label: "Cash in", value: "$64,000", width: "80%" },
        { label: "Cash out", value: "$29,400", width: "42%" },
      ],
      quarterly: [
        { label: "Cash in", value: "$192,000", width: "90%" },
        { label: "Cash out", value: "$88,200", width: "50%" },
      ],
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {summary.map((item) => <Card key={item.label} className="shadow-sm"><CardHeader><CardTitle className="text-sm text-muted-foreground">{item.label}</CardTitle></CardHeader><CardContent><p className="text-xl font-semibold">{item.value}</p></CardContent></Card>)}
      </div>
      <Card className="shadow-sm">
      <CardHeader><CardTitle>Cash Flow Waterfall</CardTitle></CardHeader>
      <CardContent>
      <Tabs value={view} onValueChange={setView}>
      <TabsList><TabsTrigger value="monthly">Monthly</TabsTrigger><TabsTrigger value="quarterly">Quarterly</TabsTrigger></TabsList>
      <TabsContent value={view} className="mt-4 space-y-3">
      {flows[view].map((row) => (
      <div key={row.label} className="space-y-1">
      <div className="flex justify-between text-xs"><span>{row.label}</span><Badge variant="secondary">{row.value}</Badge></div>
      <div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-accent" style={{ width: row.width }} /></div>
      </div>
      ))}
      </TabsContent>
      </Tabs>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}


import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export default function ReportsProfitLoss() {
    const [view, setView] = useState("monthly")
    const rows = {
      monthly: [
        { name: "Consulting income", amount: 42100, change: "+8%" },
        { name: "Operating expenses", amount: 24900, change: "-2%" },
      ],
      quarterly: [
        { name: "Q2 revenue", amount: 128400, change: "+12%" },
        { name: "Q2 expenses", amount: 74120, change: "+4%" },
      ],
      category: [
        { name: "Services", amount: 86300, change: "+9%" },
        { name: "Software", amount: 8210, change: "+3%" },
      ],
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[
      { label: "Total Income", value: "$128,400" },
      { label: "Total Expenses", value: "$74,120" },
      { label: "Net Profit", value: "$54,280" },
      ].map((item) => (
      <Card key={item.label} className="shadow-sm"><CardHeader><CardTitle className="text-sm text-muted-foreground">{item.label}</CardTitle></CardHeader><CardContent><p className="text-2xl font-semibold">{item.value}</p></CardContent></Card>
      ))}
      </div>
      <Card className="shadow-sm">
      <CardHeader><CardTitle>Breakdown</CardTitle></CardHeader>
      <CardContent>
      <Tabs value={view} onValueChange={setView}>
      <TabsList><TabsTrigger value="monthly">Monthly</TabsTrigger><TabsTrigger value="quarterly">Quarterly</TabsTrigger><TabsTrigger value="category">Category</TabsTrigger></TabsList>
      <TabsContent value={view} className="mt-4">
      <Table>
      <TableHeader><TableRow><TableHead>Line Item</TableHead><TableHead>Amount</TableHead><TableHead>Change</TableHead></TableRow></TableHeader>
      <TableBody>{rows[view].map((row) => <TableRow key={row.name}><TableCell>{row.name}</TableCell><TableCell>${row.amount.toLocaleString()}</TableCell><TableCell><Badge variant="secondary">{row.change}</Badge></TableCell></TableRow>)}</TableBody>
      </Table>
      </TabsContent>
      </Tabs>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
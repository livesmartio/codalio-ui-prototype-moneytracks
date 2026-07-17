

import { useMemo, useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export default function Expenses() {
    const [vendor, setVendor] = useState("")
    const [category, setCategory] = useState("all")
    const [range, setRange] = useState("month")
    const [notice, setNotice] = useState("Ready")
    const rows = [
      { id: "e1", date: "2026-06-02", vendor: "AWS", category: "operations", amount: 520 },
      { id: "e2", date: "2026-06-04", vendor: "Meta Ads", category: "marketing", amount: 900 },
      { id: "e3", date: "2026-06-06", vendor: "Payroll Co", category: "payroll", amount: 6700 },
    ]
    const filtered = useMemo(() => rows.filter((row) => {
      const vendorMatch = row.vendor.toLowerCase().includes(vendor.toLowerCase())
      const categoryMatch = category === "all" ? true : row.category === category
      return vendorMatch && categoryMatch
    }), [rows, vendor, category])
    const totals = {
      operations: rows.filter((row) => row.category === "operations").reduce((sum, row) => sum + row.amount, 0),
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
      <Card className="shadow-sm">
      <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
      <Input value={vendor} onChange={(event) => setVendor(event.target.value)} placeholder="Filter vendor" className="md:max-w-xs" />
      <Select value={category} onValueChange={setCategory}>
      <SelectTrigger className="md:max-w-[180px]"><SelectValue placeholder="Category" /></SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="all">All categories</SelectItem>
      <SelectItem value="operations">Operations</SelectItem>
      <SelectItem value="marketing">Marketing</SelectItem>
      <SelectItem value="payroll">Payroll</SelectItem>
      </SelectContent>
      </Select>
      <Button className="md:ml-auto" onClick={() => setNotice("Expense form opened")}>Add Expense</Button>
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardHeader><CardTitle>Expense Tracking</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <Table>
      <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Vendor</TableHead><TableHead>Category</TableHead><TableHead>Amount</TableHead></TableRow></TableHeader>
      <TableBody>{filtered.map((item) => <TableRow key={item.id}><TableCell>{item.date}</TableCell><TableCell>{item.vendor}</TableCell><TableCell>{item.category}</TableCell><TableCell>${item.amount.toLocaleString()}</TableCell></TableRow>)}</TableBody>
      </Table>
      <Tabs value={range} onValueChange={setRange}>
      <TabsList><TabsTrigger value="month">This month</TabsTrigger><TabsTrigger value="quarter">Quarter</TabsTrigger></TabsList>
      <TabsContent value="month" className="text-sm text-muted-foreground">Top category: Operations (${totals.operations})</TabsContent>
      <TabsContent value="quarter" className="text-sm text-muted-foreground">Quarter spend trend is stable across categories.</TabsContent>
      </Tabs>
      <p className="text-xs text-muted-foreground">{notice}</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}


import { useMemo, useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "../components/ui/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

export default function Income() {
    const [query, setQuery] = useState("")
    const [category, setCategory] = useState("all")
    const [message, setMessage] = useState("Ready")
    const rows = [
      { id: "i1", date: "2026-06-01", source: "Acme Corp", category: "services", amount: 4200, status: "Received" },
      { id: "i2", date: "2026-06-03", source: "Northwind", category: "retainer", amount: 1800, status: "Pending" },
      { id: "i3", date: "2026-06-05", source: "Website referral", category: "other", amount: 700, status: "Received" },
    ]
    const filtered = useMemo(() => rows.filter((row) => {
      const queryMatch = row.source.toLowerCase().includes(query.toLowerCase())
      const categoryMatch = category === "all" ? true : row.category === category
      return queryMatch && categoryMatch
    }), [rows, query, category])
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
      <Card className="shadow-sm">
      <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by source or client" className="md:max-w-xs" />
      <Select value={category} onValueChange={setCategory}>
      <SelectTrigger className="md:max-w-[180px]"><SelectValue placeholder="Category" /></SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground">
      <SelectItem value="all">All categories</SelectItem>
      <SelectItem value="services">Services</SelectItem>
      <SelectItem value="retainer">Retainer</SelectItem>
      <SelectItem value="other">Other</SelectItem>
      </SelectContent>
      </Select>
      <Button className="md:ml-auto" onClick={() => setMessage("Income entry form opened")}>Add Income</Button>
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardHeader><CardTitle>Income Tracking</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <Table>
      <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Source</TableHead><TableHead>Category</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
      <TableBody>
      {filtered.map((item) => (
      <TableRow key={item.id}>
      <TableCell>{item.date}</TableCell><TableCell>{item.source}</TableCell><TableCell>{item.category}</TableCell><TableCell>${item.amount.toLocaleString()}</TableCell><TableCell><Badge variant="secondary">{item.status}</Badge></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <Pagination><PaginationContent><PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem></PaginationContent></Pagination>
      <p className="text-xs text-muted-foreground">{message}</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
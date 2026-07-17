

import { MoreHorizontal } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Textarea } from "../components/ui/textarea";

import { useState } from "react";

export default function Invoices() {
    const statusCards = [
      { label: "Draft", value: "12" },
      { label: "Sent", value: "28" },
      { label: "Paid", value: "43" },
      { label: "Overdue", value: "5" },
    ]
    const rows = [
      { invoice: "INV-1021", client: "Acme Corp", due: "2026-06-18", amount: 4200, status: "Sent" },
      { invoice: "INV-1022", client: "Northwind", due: "2026-06-10", amount: 1800, status: "Paid" },
      { invoice: "INV-1023", client: "Bluegate", due: "2026-06-08", amount: 950, status: "Overdue" },
    ]
    const [status, setStatus] = useState("all")
    const [search, setSearch] = useState("")
    const [message, setMessage] = useState("No recent invoice action")
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {statusCards.map((card) => (
      <Card key={card.label} className="shadow-sm">
      <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">{card.label}</CardTitle></CardHeader>
      <CardContent><p className="text-2xl font-semibold">{card.value}</p></CardContent>
      </Card>
      ))}
      </div>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.4fr_1fr]">
      <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between"><CardTitle>Invoices</CardTitle><Button onClick={() => setMessage("Invoice composer opened")}>Create Invoice</Button></CardHeader>
      <CardContent className="space-y-3">
      <div className="flex gap-3">
      <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search invoice or client" />
      <Select value={status} onValueChange={setStatus}><SelectTrigger className="max-w-[180px]"><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="all">All status</SelectItem><SelectItem value="sent">Sent</SelectItem><SelectItem value="paid">Paid</SelectItem><SelectItem value="overdue">Overdue</SelectItem></SelectContent></Select>
      </div>
      <Table>
      <TableHeader><TableRow><TableHead>Invoice #</TableHead><TableHead>Client</TableHead><TableHead>Due Date</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead><TableHead /></TableRow></TableHeader>
      <TableBody>{rows.filter((row) => (status === "all" ? true : row.status.toLowerCase() === status)).filter((row) => `${row.invoice}${row.client}`.toLowerCase().includes(search.toLowerCase())).map((row) => <TableRow key={row.invoice}><TableCell>{row.invoice}</TableCell><TableCell>{row.client}</TableCell><TableCell>{row.due}</TableCell><TableCell>${row.amount.toLocaleString()}</TableCell><TableCell><Badge variant="secondary">{row.status}</Badge></TableCell><TableCell><DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end" className="bg-popover text-popover-foreground"><DropdownMenuItem>View</DropdownMenuItem><DropdownMenuItem>Send reminder</DropdownMenuItem></DropdownMenuContent></DropdownMenu></TableCell></TableRow>)}</TableBody>
      </Table>
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardHeader><CardTitle>Quick Create</CardTitle></CardHeader>
      <CardContent className="space-y-3">
      <Input placeholder="Client name" />
      <Input placeholder="Amount" />
      <Textarea placeholder="Line item details" />
      <Button className="w-full" onClick={() => setMessage("Draft invoice saved")}>Save Draft</Button>
      <p className="text-xs text-muted-foreground">{message}</p>
      </CardContent>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
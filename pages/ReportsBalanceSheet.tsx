import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";



export default function ReportsBalanceSheet() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[
      { label: "Assets", value: "$240,000" },
      { label: "Liabilities", value: "$98,000" },
      { label: "Equity", value: "$142,000" },
      ].map((item) => (
      <Card key={item.label} className="shadow-sm"><CardHeader><CardTitle className="text-sm text-muted-foreground">{item.label}</CardTitle></CardHeader><CardContent><p className="text-2xl font-semibold">{item.value}</p></CardContent></Card>
      ))}
      </div>
      <Card className="shadow-sm">
      <CardHeader><CardTitle>Accounts</CardTitle></CardHeader>
      <CardContent>
      <Table>
      <TableHeader><TableRow><TableHead>Account</TableHead><TableHead>Type</TableHead><TableHead>Current Balance</TableHead></TableRow></TableHeader>
      <TableBody>
      <TableRow><TableCell>Operating Cash</TableCell><TableCell>Asset</TableCell><TableCell>$92,760</TableCell></TableRow>
      <TableRow><TableCell>Accounts Receivable</TableCell><TableCell>Asset</TableCell><TableCell>$38,200</TableCell></TableRow>
      <TableRow><TableCell>Credit Line</TableCell><TableCell>Liability</TableCell><TableCell>$24,500</TableCell></TableRow>
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
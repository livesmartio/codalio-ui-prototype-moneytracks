import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

export default function BankAccounts() {
  const banks = [
    { name: "First National", accounts: 3, status: "Connected" },
    { name: "Mercury", accounts: 2, status: "Syncing" },
  ]

  const queue = [
    { id: "q1", date: "2026-06-02", description: "Stripe transfer", amount: 8200 },
    { id: "q2", date: "2026-06-04", description: "Office lease", amount: 2400 },
    { id: "q3", date: "2026-06-06", description: "Card settlement", amount: 1750 },
  ]

  const [selected, setSelected] = useState<string[]>([])
  const [result, setResult] = useState("No reconciliation action yet")

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id]))
  }

  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
        <section className="space-y-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1.3fr]">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Connected Banks</CardTitle>
                <CardDescription>Manage account connections and sync health.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {banks.map((bank) => (
                  <div key={bank.name} className="flex items-center justify-between rounded-lg border border-border p-3">
                    <div>
                      <p className="font-medium">{bank.name}</p>
                      <p className="text-xs text-muted-foreground">{bank.accounts} accounts</p>
                    </div>
                    <Badge variant="secondary">{bank.status}</Badge>
                  </div>
                ))}
                <Button className="w-full" onClick={() => setResult("Bank connection flow started")}>
                  Connect New Bank
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Reconciliation Queue</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-10" />
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {queue.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell>
                          <Checkbox checked={selected.includes(row.id)} onCheckedChange={() => toggle(row.id)} />
                        </TableCell>
                        <TableCell>{row.date}</TableCell>
                        <TableCell>{row.description}</TableCell>
                        <TableCell>${row.amount.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={() => setResult("Matched selected entries")}>Match</Button>
                  <Button variant="outline" onClick={() => setResult("Excluded selected entries")}>Exclude</Button>
                  <Button variant="outline" onClick={() => setResult("Rule created from selected entries")}>Create Rule</Button>
                </div>
                <p className="text-xs text-muted-foreground">{result}</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}
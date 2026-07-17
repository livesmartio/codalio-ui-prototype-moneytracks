

import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { Switch } from "../components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Textarea } from "../components/ui/textarea";

export default function Settings() {
    const [company, setCompany] = useState("MoneyTracks LLC")
    const [address, setAddress] = useState("123 Market Street, San Francisco")
    const [status, setStatus] = useState("No recent updates")
    const [preferences, setPreferences] = useState([
      { key: "email_reminders", label: "Email reminders", enabled: true },
      { key: "weekly_summary", label: "Weekly summary", enabled: true },
      { key: "overdue_alerts", label: "Overdue alerts", enabled: false },
    ])
    const togglePreference = (key: string) => {
      setPreferences((prev) => prev.map((item) => (item.key === key ? { ...item, enabled: !item.enabled } : item)))
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1.2fr]">
      <Card className="shadow-sm">
      <CardHeader><CardTitle>Organization</CardTitle></CardHeader>
      <CardContent className="space-y-3">
      <div className="space-y-1"><Label>Company name</Label><Input value={company} onChange={(event) => setCompany(event.target.value)} /></div>
      <div className="space-y-1"><Label>Address</Label><Textarea value={address} onChange={(event) => setAddress(event.target.value)} /></div>
      <Button onClick={() => setStatus("Organization settings saved")}>Save</Button>
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardHeader><CardTitle>Preferences</CardTitle></CardHeader>
      <CardContent className="space-y-3">
      {preferences.map((pref) => <div key={pref.key} className="flex items-center justify-between rounded-lg border border-border p-3"><Label htmlFor={pref.key}>{pref.label}</Label><Switch id={pref.key} checked={pref.enabled} onCheckedChange={() => togglePreference(pref.key)} /></div>)}
      <Separator />
      <Table>
      <TableHeader><TableRow><TableHead>User</TableHead><TableHead>Role</TableHead><TableHead>Access</TableHead></TableRow></TableHeader>
      <TableBody>
      <TableRow><TableCell>Jordan Lee</TableCell><TableCell>Admin</TableCell><TableCell><Badge>Full</Badge></TableCell></TableRow>
      <TableRow><TableCell>Priya Shah</TableCell><TableCell>Bookkeeper</TableCell><TableCell><Badge variant="secondary">Financial</Badge></TableCell></TableRow>
      </TableBody>
      </Table>
      <p className="text-xs text-muted-foreground">{status}</p>
      </CardContent>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
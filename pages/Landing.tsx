

import { Link } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";

export default function Landing() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <Card className="overflow-hidden border-0 bg-gradient-to-br from-primary via-accent to-cyan-400 text-primary-foreground shadow-xl">
      <CardContent className="space-y-6 p-8 sm:p-12">
      <Badge variant="secondary" className="w-fit bg-white/20 text-primary-foreground">MoneyTracks</Badge>
      <div className="space-y-3">
      <h1 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">Finance clarity for growing businesses</h1>
      <p className="max-w-2xl text-sm text-primary-foreground/90 sm:text-base">Track income, expenses, invoices, and cash flow in one clean workspace.</p>
      </div>
      <div className="flex flex-wrap gap-3">
      <Button asChild variant="secondary">
      <Link to="/dashboard">Open Dashboard</Link>
      </Button>
      <Button asChild variant="outline" className="border-white/40 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground">
      <Link to="/reports">View Reports</Link>
      </Button>
      </div>
      </CardContent>
      </Card>
  <section className="space-y-4">
  <h2 className="text-xl font-semibold tracking-tight text-foreground">Built for small business momentum</h2>
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
  {[
  {
  title: "Income & Expense Tracking",
  description: "Record transactions quickly with clear categories and notes.",
  },
  {
  title: "Professional Invoicing",
  description: "Send polished invoices and monitor payment status at a glance.",
  },
  {
  title: "Financial Reporting",
  description: "Understand profitability and cash movement with actionable reports.",
  },
  {
  title: "Bank Reconciliation",
  description: "Match imported transactions and keep books accurate.",
  },
  ].map((item) => (
  <Card key={item.title} className="shadow-sm">
  <CardHeader>
  <CardTitle className="text-base">{item.title}</CardTitle>
  <CardDescription>{item.description}</CardDescription>
  </CardHeader>
  <CardContent className="pt-0" />
  </Card>
  ))}
  </div>
  </section>
  <section className="space-y-4">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">How MoneyTracks works</h2>
      <Card className="shadow-sm">
      <CardContent className="p-6">
      {[
      "Connect accounts",
      "Categorize activity",
      "Review dashboard insights",
      "Send invoices and run reports",
      ].map((step, index) => (
      <div key={step} className="space-y-3">
      <div className="flex items-center gap-3">
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">{index + 1}</div>
      <p className="text-sm text-foreground">{step}</p>
      </div>
      {index < 3 ? <Separator /> : null}
      </div>
      ))}
      </CardContent>
      </Card>
      </section>
  <Card className="border-primary/20 bg-primary/5 shadow-sm">
      <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
      <div>
      <h3 className="text-lg font-semibold text-foreground">Take control of your business finances</h3>
      <p className="text-sm text-muted-foreground">Get a real-time view of cash position, invoices, and profitability.</p>
      </div>
      <Button asChild>
      <Link to="/dashboard">Go to Dashboard</Link>
      </Button>
      </CardContent>
      </Card>
      </div>
    </div>
  );
}
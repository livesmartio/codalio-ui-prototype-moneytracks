import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Income from "./pages/Income";
import Expenses from "./pages/Expenses";
import Reports from "./pages/Reports";
import Invoices from "./pages/Invoices";
import ReportsProfitLoss from "./pages/ReportsProfitLoss";
import ReportsCashFlow from "./pages/ReportsCashFlow";
import BankAccounts from "./pages/BankAccounts";
import Settings from "./pages/Settings";
import ReportsBalanceSheet from "./pages/ReportsBalanceSheet";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/income" element={<Income />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/invoices" element={<Invoices />} />
      <Route path="/reports/profit-loss" element={<ReportsProfitLoss />} />
      <Route path="/reports/cash-flow" element={<ReportsCashFlow />} />
      <Route path="/bank-accounts" element={<BankAccounts />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/reports/balance-sheet" element={<ReportsBalanceSheet />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
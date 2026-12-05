import { Navigate, Route, Routes } from "react-router";

import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./components/dashboard/Dashboard";
import Transactions from "./components/dashboard/Transactions";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/budgets" element={<div className="p-8">Budgets comming soon.</div>} />
        <Route path="/settings" element={<div className="p-8">Settings page comming soon.</div>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
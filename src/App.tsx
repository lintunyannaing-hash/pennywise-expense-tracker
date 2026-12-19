import { Route, Routes } from "react-router";

import AppLayout from "./layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Budgets from "./pages/Budgets"

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/budgets" element={<Budgets />}/>
        <Route path="/profile" element={<div className="p-8">Profile page comming soon.</div>} />
      </Route>
    </Routes>
  )
}

export default App
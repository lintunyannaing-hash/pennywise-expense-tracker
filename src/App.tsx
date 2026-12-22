import { Route, Routes } from "react-router";

import AppLayout from "./layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Budgets from "./pages/Budgets"
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/budgets" element={<Budgets />}/>
        <Route path="/profile" element={<Profile />}/>
      </Route>
    </Routes>
  )
}

export default App
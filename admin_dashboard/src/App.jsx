import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import PendingReports from "./pages/PendingReports";
import CrimeMap from "./pages/CrimeMap";
import Hotspots from "./pages/Hotspots";
import Settings from "./pages/Settings";
import Login from "./pages/Login";

function App() {
const token = localStorage.getItem("token");

if (!token) {
return <Login />;
}

return ( <BrowserRouter> <Layout> <Routes>
<Route
path="/"
element={<Dashboard />}
/>
<Route
  path="/map"
  element={<CrimeMap />}
/>


      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/reports"
        element={<Reports />}
      />

      <Route
        path="/pending"
        element={<PendingReports />}
      />

      <Route
        path="/hotspots"
        element={<Hotspots />}
      />

      <Route
        path="/settings"
        element={<Settings />}
      />
    </Routes>
  </Layout>
</BrowserRouter>


);
}

export default App;

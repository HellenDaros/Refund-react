import { Routes, Route } from "react-router";

import { Refound } from "../pages/Refound.tsx";
import { NotFound } from "../pages/NotFound.tsx";
import { AppLayout } from "../components/AppLayout.tsx";
import { Confirm } from "../pages/Confirm.tsx";

export function EmployeeRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route path="/" element={<Refound />} />
        <Route path="/confirm" element={<Confirm />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Careers from "./pages/Careers";
import CareerDetail from "./pages/CareerDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Advisor from "./pages/Advisor";
import Plans from "./pages/Plans";
import PlanNew from "./pages/PlanNew";
import PlanDetail from "./pages/PlanDetail";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* საჯარო გვერდები */}
        <Route path="/" element={<Home />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:slug" element={<CareerDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* დაცული გვერდები: მხოლოდ ავტორიზებული მომხმარებლებისთვის */}
        <Route element={<ProtectedRoute />}>
          <Route path="/advisor" element={<Advisor />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/plans/new" element={<PlanNew />} />
          <Route path="/plans/:id" element={<PlanDetail />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

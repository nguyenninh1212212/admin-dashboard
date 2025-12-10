import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { OverviewDashboard } from "./components/OverviewDashboard";
import { UsersManagement } from "./components/UsersManagement";
import { ArtistsManagement } from "./components/ArtistsManagement";
import { SongsManagement } from "./components/SongsManagement";
import { PaymentsBilling } from "./components/PaymentsBilling";
import { Settings } from "./components/Settings";
import { Outlet, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./useHook/ProtectedRoute";
import Login from "./components/Login";

function AppLayout() {
  return (
    <div className="flex min-h-screen bg-[#0B1220]">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <Header />
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Tất cả route bên trong cần login */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<OverviewDashboard />} />
        <Route path="dashboard" element={<OverviewDashboard />} />
        <Route path="users" element={<UsersManagement />} />
        <Route path="artists" element={<ArtistsManagement />} />
        <Route path="songs" element={<SongsManagement />} />
        <Route path="payments" element={<PaymentsBilling />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Trang login */}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default function App() {
  return <AppRoutes />;
}

import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { OverviewDashboard } from "./components/OverviewDashboard";
import { UsersManagement } from "./components/UsersManagement";
import { ArtistsManagement } from "./components/ArtistsManagement";
import { SongsManagement } from "./components/SongsManagement";
import { PaymentsBilling } from "./components/PaymentsBilling";
import { Settings } from "./components/Settings";

export default function App() {
  const [activeScreen, setActiveScreen] = useState("dashboard");
  const renderScreen = () => {
    switch (activeScreen) {
      case "dashboard":
        return <OverviewDashboard />;
      case "users":
        return <UsersManagement />;
      case "artists":
        return <ArtistsManagement />;
      case "songs":
        return <SongsManagement />;
      case "payments":
        return <PaymentsBilling />;
      case "settings":
        return <Settings />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0B1220]">
      <Sidebar activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
      <div className="flex-1 flex flex-col ml-64">
        <Header />
        <main className="flex-1 p-8">{renderScreen()}</main>
      </div>
    </div>
  );
}

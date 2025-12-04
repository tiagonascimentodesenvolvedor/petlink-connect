import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import BottomNav from "./BottomNav";

interface AppLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  showBottomNav?: boolean;
}

const AppLayout = ({ children, showHeader = true, showBottomNav = true }: AppLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {showHeader && <Header onMenuClick={() => setSidebarOpen(true)} />}
      
      <main>{children}</main>
      
      {showBottomNav && <BottomNav />}
    </div>
  );
};

export default AppLayout;

import BottomNav from "@/components/ui/BottomNav";
import HeaderBar from "@/components/ui/HeaderBar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <div>
        <HeaderBar />
        <div className="px-4 pb-24">{children}</div>
      </div>
      <BottomNav />
    </div>
  );
}



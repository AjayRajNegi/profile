import { Inter } from "next/font/google";
import LeftSidebar from "@/components/layout/LeftSidebar";
import MainContent from "@/components/layout/MainContent";
import RightSidebar from "@/components/layout/RightSidebar";
import TopBar from "@/components/layout/TopBar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function PortfolioPage() {
  return (
    <div
      className={`${inter.className} flex h-screen w-full flex-col lg:overflow-hidden bg-white text-neutral-900`}
    >
      <TopBar />
      <div className="hidden min-h-0 overflow-x-hidden overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden lg:flex lg:flex-1">
        <LeftSidebar />
        <MainContent scrollable={false} />
        <RightSidebar />
      </div>
      <div className="flex flex-col lg:hidden">
        <LeftSidebar />
        <RightSidebar />
        <MainContent />
      </div>
    </div>
  );
}

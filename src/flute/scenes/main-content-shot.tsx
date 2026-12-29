import { Surface } from "@webprodigies/flute";
import { Inter } from "next/font/google";
import LeftSidebar from "@/components/layout/LeftSidebar";
import MainContent from "@/components/layout/MainContent";
import RightSidebar from "@/components/layout/RightSidebar";
import TopBar from "@/components/layout/TopBar";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function MainContentShot() {
  return (
    <Surface id="page" style={{ width: 1440, height: 900 }}>
      <div
        className={`${inter.className} flex flex-col overflow-hidden bg-white text-neutral-900`}
        style={{ width: 1440, height: 900 }}
      >
        <TopBar />
        <div className="flex flex-1 min-h-0 overflow-hidden">
          <LeftSidebar />
          <MainContent />
          <RightSidebar />
        </div>
      </div>
    </Surface>
  );
}

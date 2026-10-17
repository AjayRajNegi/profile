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

const PAGE_W = 1440,
  PAGE_H = 900,
  X0 = 240,
  Y0 = 90;
const SIDE_W = PAGE_W * 0.27,
  MAIN_W = PAGE_W - 2 * SIDE_W,
  TOPBAR_H = 56;

export default function HeroShot() {
  return (
    <>
      <Surface
        id="page"
        style={{
          position: "absolute",
          left: X0,
          top: Y0,
          width: PAGE_W,
          height: PAGE_H,
        }}
      >
        <div
          className={`${inter.className} flex flex-col overflow-hidden bg-white text-neutral-900`}
          style={{ width: PAGE_W, height: PAGE_H }}
        >
          <TopBar />
          <div className="flex flex-1 min-h-0 overflow-hidden">
            <LeftSidebar />
            <div className="h-full flex-1 border-r border-neutral-200" />{" "}
            {/* empty slot */}
            <RightSidebar />
          </div>
        </div>
      </Surface>

      <Surface
        id="main"
        style={{
          position: "absolute",
          left: X0 + SIDE_W,
          top: Y0 + TOPBAR_H,
          width: MAIN_W,
          height: PAGE_H - TOPBAR_H,
        }}
      >
        <div
          className={`${inter.className} flex bg-white text-neutral-900`}
          style={{ width: MAIN_W, height: PAGE_H - TOPBAR_H }}
        >
          <MainContent />
        </div>
      </Surface>
    </>
  );
}

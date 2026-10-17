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

// Real page is 1440x900; keep it centered inside the 1920x1080 scene canvas.
const PAGE_W = 1440;
const PAGE_H = 900;
const CANVAS_W = 1920;
const CANVAS_H = 1080;
const X0 = (CANVAS_W - PAGE_W) / 2;
const Y0 = (CANVAS_H - PAGE_H) / 2;

// Same column widths as the live page: sidebars are lg:w-[27%], main is flex-1.
const SIDE_W = PAGE_W * 0.27;
const MAIN_W = PAGE_W - 2 * SIDE_W;

export default function ExtrudeMain() {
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
          <div className="hidden lg:flex lg:flex-1 min-h-0 overflow-hidden">
            <LeftSidebar />
            {/* Empty slot: the real MainContent is lifted onto its own Surface. */}
            <div className="h-full flex-1 border-r border-neutral-200" />
            <RightSidebar />
          </div>
        </div>
      </Surface>

      <Surface
        id="main"
        style={{
          position: "absolute",
          left: X0 + SIDE_W,
          top: Y0,
          width: MAIN_W,
          height: PAGE_H,
        }}
      >
        <div
          className={`${inter.className} flex bg-white text-neutral-900`}
          style={{ width: MAIN_W, height: PAGE_H }}
        >
          <MainContent />
        </div>
      </Surface>
    </>
  );
}
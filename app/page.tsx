"use client";

import { Canvas } from "@/components/canvas/Canvas";
import { FloatingNavbar } from "@/components/layout/FloatingNavbar";
import { LeftSidebar } from "@/components/layout/LeftSidebar";
import { RightPanel } from "@/components/layout/RightPanel";
import { BottomToolbar } from "@/components/layout/BottomToolbar";
import { StatsDisplay } from "@/components/layout/StatsDisplay";

export default function Home() {
  return (
    <main className="h-screen w-screen overflow-hidden relative bg-gradient-to-br from-canvas-from to-canvas-to">
      {/* Floating Navbar */}
      <FloatingNavbar />

      {/* Left Sidebar */}
      <LeftSidebar />

      {/* Stats Display */}
      <StatsDisplay />

      {/* Main Canvas */}
      <Canvas />

      {/* Right Panel */}
      <RightPanel />

      {/* Bottom Toolbar */}
      <BottomToolbar />
    </main>
  );
}

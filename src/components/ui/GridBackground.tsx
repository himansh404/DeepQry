import { cn } from "@/lib/utils";
import React from "react";

export function GridBackground() {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          // Use dark grid lines on black background
          "[background-image:linear-gradient(to_right,#232323_1px,transparent_1px),linear-gradient(to_bottom,#232323_1px,transparent_1px)]",
          "bg-[#18181b]"
        )}
      />
      {/* Radial gradient for a subtle center glow, still dark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#18181b] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
    </div>
  );
}
import React from "react";

export default function CalendarMock() {
  // simple fixed month grid to look like screenshot (UI only)
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  // August 2025-like spacing (placeholder)
  const cells = [
    "", "", "", "", "", 1, 2,
    3, 4, 5, 6, 7, 8, 9,
    10, 11, 12, 13, 14, 15, 16,
    17, 18, 19, 20, 21, 22, 23,
    24, 25, 26, 27, 28, 29, 30,
    31, "", "", "", "", "", ""
  ];

  return (
    <div className="rounded-2xl bg-white/60 border border-[#E3D8FA] p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs font-semibold text-[#2A1846]">August 2025</div>
        <div className="text-xs text-[#5B4B74]">‹   ›</div>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center">
        {days.map((d) => (
          <div key={d} className="text-[11px] font-semibold text-[#5B4B74]">
            {d}
          </div>
        ))}

        {cells.map((v, idx) => {
          const isSelected = v === 21; // highlight like screenshot vibe
          return (
            <div
              key={idx}
              className={`h-8 rounded-xl grid place-items-center text-xs border ${
                v === ""
                  ? "border-transparent"
                  : isSelected
                  ? "bg-[#6D28D9] text-white border-[#6D28D9]"
                  : "bg-white border-[#E3D8FA] text-[#2A1846]"
              }`}
            >
              {v}
            </div>
          );
        })}
      </div>
    </div>
  );
}

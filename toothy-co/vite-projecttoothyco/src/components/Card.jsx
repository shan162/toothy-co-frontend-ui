import React from "react";

export function Card({ className = "", children }) {
  return (
    <div className={`rounded-2xl bg-[#EDE6FA] border border-[#E3D8FA] shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, right }) {
  return (
    <div className="px-5 pt-4 pb-3 flex items-start justify-between gap-4">
      <div>
        <div className="text-lg font-semibold text-[#2A1846]">{title}</div>
        {subtitle ? <div className="text-sm text-[#5B4B74] mt-0.5">{subtitle}</div> : null}
      </div>
      {right}
    </div>
  );
}

export function CardBody({ className = "", children }) {
  return <div className={`px-5 pb-5 ${className}`}>{children}</div>;
}

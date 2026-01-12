import React from "react";

export function Input({ label, className = "", ...props }) {
  return (
    <label className={`block ${className}`}>
      {label ? <div className="text-xs font-medium text-[#5B4B74] mb-1">{label}</div> : null}
      <input
        className="w-full rounded-xl border border-[#E3D8FA] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
        {...props}
      />
    </label>
  );
}

export function Select({ label, className = "", children, ...props }) {
  return (
    <label className={`block ${className}`}>
      {label ? <div className="text-xs font-medium text-[#5B4B74] mb-1">{label}</div> : null}
      <select
        className="w-full rounded-xl border border-[#E3D8FA] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
        {...props}
      >
        {children}
      </select>
    </label>
  );
}

export function Textarea({ label, className = "", ...props }) {
  return (
    <label className={`block ${className}`}>
      {label ? <div className="text-xs font-medium text-[#5B4B74] mb-1">{label}</div> : null}
      <textarea
        className="w-full min-h-[84px] rounded-xl border border-[#E3D8FA] bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
        {...props}
      />
    </label>
  );
}

export function Button({ variant = "primary", className = "", children, ...props }) {
  const styles =
    variant === "secondary"
      ? "bg-white text-[#2A1846] border border-[#E3D8FA] hover:bg-[#F7F3FF]"
      : variant === "danger"
      ? "bg-rose-600 text-white hover:bg-rose-700"
      : "bg-[#6D28D9] text-white hover:bg-[#5B21B6]";

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition shadow-sm ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

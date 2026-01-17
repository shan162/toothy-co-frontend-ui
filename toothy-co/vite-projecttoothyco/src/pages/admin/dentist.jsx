// src/pages/admin/dentist.jsx
import React, { useMemo, useState } from "react";
import { Search, Plus, Pencil, Trash2, ChevronDown } from "lucide-react";

const WEEK = ["S", "M", "T", "W", "T", "F", "S"];

function AvailabilityWeek({ active = [false, false, false, true, true, true, false] }) {
  return (
    <div className="flex items-center gap-2">
      {WEEK.map((d, i) => {
        const on = !!active[i];
        return (
          <span
            key={`${d}-${i}`}
            className={[
              "h-6 w-6 rounded-full grid place-items-center text-[11px] font-semibold",
              on
                ? "bg-[#6D28D9] text-white"
                : "bg-[#E9E9EE] text-[#7B7B8A]",
            ].join(" ")}
          >
            {d}
          </span>
        );
      })}
    </div>
  );
}

function StatusText({ status }) {
  const cls =
    status === "AVAILABLE"
      ? "text-emerald-500"
      : status === "FULLY BOOKED"
      ? "text-rose-500"
      : "text-gray-300";

  return <span className={`font-semibold text-xs ${cls}`}>{status}</span>;
}

export default function Dentist() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("name");

  const rows = useMemo(
    () => [
      {
        name: "Maribeth S. Del Rosario",
        phone: "09194197551",
        email: "maribethdelrosario@gmail.com",
        availability: [false, false, false, true, true, true, true],
        status: "AVAILABLE",
      },
      {
        name: "Sharon Cuneta",
        phone: "09194197551",
        email: "Sharon_Cuneta@gmail.com",
        availability: [false, true, false, true, true, true, false],
        status: "FULLY BOOKED",
      },
      {
        name: "Joseph Rizal",
        phone: "09194197551",
        email: "jrizal@gmail.com",
        availability: [false, true, true, true, true, true, false],
        status: "AVAILABLE",
      },
      {
        name: "Tandang Sora",
        phone: "09194197551",
        email: "TandangSora@gmail.com",
        availability: [true, false, false, false, false, false, true],
        status: "AVAILABLE",
      },
      {
        name: "Viceral Ganda",
        phone: "09194197551",
        email: "ViceGanda@gmail.com",
        availability: [true, false, false, false, false, false, true],
        status: "UNAVAILABLE",
      },
      {
        name: "Batang Sora",
        phone: "09194197551",
        email: "youngSora@gmail.com",
        availability: [false, false, false, true, true, true, true],
        status: "UNAVAILABLE",
      },
      {
        name: "Lorelei Diaz",
        phone: "09194197551",
        email: "LoreleiDiaz@gmail.com",
        availability: [false, true, false, true, true, true, false],
        status: "FULLY BOOKED",
      },
    ],
    []
  );

  const filtered = rows
    .filter((r) => r.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => {
      if (sort === "status") return a.status.localeCompare(b.status);
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="relative">
      {/* Title */}
      <h2 className="text-2xl font-semibold text-[#2A1846] mb-4">Dentists</h2>

      {/* Search row (matches screenshot) */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="h-4 w-4 text-[#A59BB7] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search Dentist"
            className="w-full h-10 pl-9 pr-3 rounded-full border border-[#E3D8FA] bg-white outline-none focus:ring-2 focus:ring-[#E3D8FA]"
          />
        </div>

        <div className="relative">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-10 w-40 rounded-full border border-[#E3D8FA] bg-white px-4 pr-10 text-sm outline-none appearance-none"
          >
            <option value="name">Sort</option>
            <option value="name">Name</option>
            <option value="status">Status</option>
          </select>
          <ChevronDown className="h-4 w-4 text-[#6B5A86] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <button className="h-10 px-5 rounded-full bg-[#4C1678] text-white text-sm font-semibold hover:opacity-95">
          Search
        </button>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-[#E3D8FA] overflow-hidden bg-white">
        <div className="overflow-auto">
          <table className="min-w-[980px] w-full text-sm">
            <thead>
              <tr className="bg-[#4C1678] text-white text-[11px]">
                <th className="text-left px-4 py-3 w-[280px]">NAME</th>
                <th className="text-left px-4 py-3 w-[320px]">CONTACT</th>
                <th className="text-left px-4 py-3 w-[260px]">AVAILABILITY</th>
                <th className="text-left px-4 py-3 w-[140px]">STATUS</th>
                <th className="text-left px-4 py-3 w-[90px]"></th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((r) => (
                <tr key={r.name} className="border-t border-[#F0EAFB]">
                  {/* name (with small edit icon like screenshot) */}
                  <td className="px-4 py-3 text-[#2A1846]">
                    <div className="flex items-center gap-2">
                      <Pencil className="h-4 w-4 text-[#B7A8D3]" />
                      <span className="text-sm">{r.name}</span>
                    </div>
                  </td>

                  {/* contact */}
                  <td className="px-4 py-3">
                    <div className="text-xs text-[#4C1678] font-semibold">{r.phone}</div>
                    <div className="text-xs text-[#2A1846] underline decoration-[#D7C8F3]">
                      {r.email}
                    </div>
                  </td>

                  {/* availability */}
                  <td className="px-4 py-3">
                    <AvailabilityWeek active={r.availability} />
                  </td>

                  {/* status */}
                  <td className="px-4 py-3">
                    <StatusText status={r.status} />
                  </td>

                  {/* actions column (trash icon like screenshot) */}
                  <td className="px-4 py-3">
                    <button
                      className="h-8 w-8 rounded-full grid place-items-center hover:bg-[#F7F3FF]"
                      onClick={() => alert("Delete (UI only)")}
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4 text-[#4C1678]" />
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td className="px-4 py-8 text-sm text-[#6B5A86]" colSpan={5}>
                    No dentists found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating + button (bottom-right like screenshot) */}
      <button
        onClick={() => alert("Add dentist (UI only)")}
        className="fixed bottom-8 right-8 h-12 w-12 rounded-full bg-[#6D28D9] text-white shadow-lg grid place-items-center hover:opacity-95"
        title="Add Dentist"
      >
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}

// src/pages/admin/appointments.jsx
import React, { useMemo, useState } from "react";
import { Card, CardBody } from "../../components/Card";
import { Button, Select } from "../../components/Controls";
import StatusPill from "../../components/StatusPill";
import { Check, X } from "lucide-react";

export default function Appointments() {
  const [status, setStatus] = useState("ALL");

  const rows = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        patient: "PATIENT NAME",
        procedure: "procedure/placeholder",
        dentist: "dentist/placeholder",
        date: "mm/dd/yyyy",
        time: "9:00 AM",
        status:
          i % 4 === 0
            ? "PENDING"
            : i % 4 === 1
            ? "APPROVED"
            : i % 4 === 2
            ? "COMPLETED"
            : "DECLINED",
      })),
    []
  );

  const filtered = rows.filter((r) => status === "ALL" || r.status === status);

  return (
    <div>
      {/* Page title */}
      <h2 className="text-2xl font-semibold text-[#2A1846] mb-4">
        Appointments
      </h2>

      {/* Filters like screenshot */}
      <div className="flex flex-wrap gap-3 mb-4">
        <Select label="Date" defaultValue="">
          <option value="">Any</option>
          <option value="today">Today</option>
          <option value="week">This week</option>
        </Select>

        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="ALL">All</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="COMPLETED">Completed</option>
          <option value="DECLINED">Declined</option>
        </Select>
      </div>

      {/* Table */}
      <Card>
        <CardBody className="pt-5">
          <div className="overflow-auto rounded-2xl border border-[#E3D8FA] bg-white/60">
            <table className="min-w-[980px] w-full text-sm">
              {/* Purple header like screenshot */}
              <thead className="text-xs text-white">
                <tr className="bg-[#5B2A86]">
                  <th className="text-left px-4 py-3">PATIENT NAME</th>
                  <th className="text-left px-4 py-3">PROCEDURE</th>
                  <th className="text-left px-4 py-3">DENTIST</th>
                  <th className="text-left px-4 py-3">DATE</th>
                  <th className="text-left px-4 py-3">TIME</th>
                  <th className="text-left px-4 py-3">STATUS</th>
                  <th className="text-left px-4 py-3">ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((r, idx) => (
                  <tr
                    key={idx}
                    className="border-b last:border-b-0 border-[#EDE6FA]"
                  >
                    <td className="px-4 py-3">{r.patient}</td>
                    <td className="px-4 py-3 text-[#5B4B74]">{r.procedure}</td>
                    <td className="px-4 py-3 text-[#5B4B74]">{r.dentist}</td>
                    <td className="px-4 py-3">{r.date}</td>
                    <td className="px-4 py-3">{r.time}</td>
                    <td className="px-4 py-3">
                      <StatusPill status={r.status} />
                    </td>

                    {/* Actions like screenshot */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Button variant="secondary" className="px-3 py-2">
                          Edit
                        </Button>

                        <button
                          title="Approve"
                          className="h-9 w-9 rounded-xl bg-emerald-50 border border-emerald-200 grid place-items-center hover:bg-emerald-100"
                          onClick={() => alert("Approved (UI only)")}
                        >
                          <Check className="h-4 w-4 text-emerald-700" />
                        </button>

                        <button
                          title="Decline"
                          className="h-9 w-9 rounded-xl bg-rose-50 border border-rose-200 grid place-items-center hover:bg-rose-100"
                          onClick={() => alert("Declined (UI only)")}
                        >
                          <X className="h-4 w-4 text-rose-700" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

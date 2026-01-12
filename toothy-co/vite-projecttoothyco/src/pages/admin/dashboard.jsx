// src/pages/admin/dashboard.jsx
import React, { useMemo } from "react";
import { Card, CardBody, CardHeader } from "../../components/Card";
import { Button } from "../../components/Controls";
import StatusPill from "../../components/StatusPill";

export default function Dashboard() {
  const todaysAppointments = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        time: `${9 + i}:00 AM`,
        patient: "PATIENT NAME",
        dentist: "Dr. Maria Santos",
        procedure: "Extraction",
        status:
          i % 3 === 0
            ? "PENDING"
            : i % 3 === 1
            ? "APPROVED"
            : "COMPLETED",
      })),
    []
  );

  const pendingRequests = [
    "001-456-789",
    "001-456-789",
    "001-456-789",
    "001-456-789",
  ];

  return (
    <div>
      {/* Page title */}
      <h2 className="text-2xl font-semibold text-[#2A1846] mb-4">
        Dashboard
      </h2>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Today's Appointments */}
        <Card className="lg:col-span-2">
          <CardHeader title="Today's Appointments" />
          <CardBody>
            <div className="overflow-auto rounded-2xl border border-[#E3D8FA] bg-white/60">
              <table className="min-w-[760px] w-full text-sm">
                <thead className="text-xs text-[#5B4B74]">
                  <tr className="border-b border-[#E3D8FA]">
                    <th className="text-left px-4 py-3">TIME</th>
                    <th className="text-left px-4 py-3">PATIENT</th>
                    <th className="text-left px-4 py-3">DENTIST</th>
                    <th className="text-left px-4 py-3">PROCEDURE</th>
                    <th className="text-left px-4 py-3">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {todaysAppointments.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b last:border-b-0 border-[#EDE6FA]"
                    >
                      <td className="px-4 py-3 text-[#2A1846]">
                        {row.time}
                      </td>
                      <td className="px-4 py-3">{row.patient}</td>
                      <td className="px-4 py-3">{row.dentist}</td>
                      <td className="px-4 py-3">{row.procedure}</td>
                      <td className="px-4 py-3">
                        <StatusPill status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>

        {/* Right side panels */}
        <div className="space-y-5">
          {/* Pending requests */}
          <Card>
            <CardHeader title="Pending Appointment Requests" />
            <CardBody>
              <div className="space-y-3">
                {pendingRequests.map((id, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-2xl bg-white/60 border border-[#E3D8FA] p-3"
                  >
                    <div>
                      <div className="text-xs text-[#5B4B74]">
                        PATIENT NAME
                      </div>
                      <div className="text-sm font-semibold text-[#2A1846]">
                        {id}
                      </div>
                    </div>
                    <Button
                      variant="secondary"
                      className="px-3 py-2"
                    >
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Report */}
          <Card>
            <CardHeader title="Appointment Report" />
            <CardBody>
              <div className="h-[160px] rounded-2xl bg-white/60 border border-[#E3D8FA] grid place-items-center text-xs text-[#5B4B74]">
                (Chart placeholder)
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

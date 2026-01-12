// src/pages/patient/history.jsx
import React, { useState } from "react";
import { Card, CardBody } from "../../components/Card";

function Tab({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm rounded-2xl transition ${
        active
          ? "bg-[#6D28D9] text-white"
          : "text-[#2A1846] hover:bg-[#F7F3FF]"
      }`}
    >
      {children}
    </button>
  );
}

function HistoryItem({ day = "Wed", date = 28, time = "9:15 AM" }) {
  return (
    <Card className="bg-white/60">
      <CardBody className="pt-5">
        <div className="flex items-start gap-4">
          {/* Date box */}
          <div className="h-12 w-12 rounded-2xl bg-[#EDE6FA] border border-[#E3D8FA] grid place-items-center">
            <div className="text-xs text-[#5B4B74] leading-none text-center">
              {day}
              <div className="text-lg font-bold text-[#2A1846] -mt-0.5">
                {date}
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex-1">
            <div className="text-sm font-semibold text-[#2A1846]">
              {time}
            </div>
            <div className="text-xs text-[#5B4B74] mt-0.5">
              Extraction
            </div>
            <div className="text-xs text-[#5B4B74]">
              X-ray Room
            </div>
            <div className="text-xs text-[#5B4B74]">
              Ms. Julianne Smith, DMD
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

export default function History() {
  const [tab, setTab] = useState("all");

  return (
    <div>
      {/* Page header + filter tabs */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="text-2xl font-semibold text-[#2A1846]">
          Appointment History
        </h2>

        <div className="flex rounded-2xl bg-white border border-[#E3D8FA] p-1">
          <Tab active={tab === "this"} onClick={() => setTab("this")}>
            This month
          </Tab>
          <Tab active={tab === "last"} onClick={() => setTab("last")}>
            Last month
          </Tab>
          <Tab active={tab === "all"} onClick={() => setTab("all")}>
            All
          </Tab>
        </div>
      </div>

      {/* History groups */}
      <div className="space-y-6">
        <div>
          <div className="text-sm font-semibold text-[#2A1846] mb-2">
            December 2025
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <HistoryItem />
            <HistoryItem time="10:45 AM" />
            <HistoryItem time="1:15 PM" />
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold text-[#2A1846] mb-2">
            August 2025
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <HistoryItem />
            <HistoryItem time="10:45 AM" />
            <HistoryItem time="1:15 PM" />
          </div>
        </div>
      </div>
    </div>
  );
}

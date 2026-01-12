// src/pages/admin/dentist.jsx
import React, { useState } from "react";
import { Card, CardBody } from "../../components/Card";
import { Button, Input, Select } from "../../components/Controls";
import StatusPill from "../../components/StatusPill";
import { Plus } from "lucide-react";

function AvailabilityDots({ dots }) {
  return (
    <div className="flex items-center gap-1.5">
      {dots.map((on, i) => (
        <span
          key={i}
          className={`h-3 w-3 rounded-full border ${
            on
              ? "bg-[#6D28D9] border-[#6D28D9]"
              : "bg-white border-[#E3D8FA]"
          }`}
        />
      ))}
    </div>
  );
}

export default function Dentist() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");

  const dentists = [
    {
      name: "Mr. Zach S. Del Rosario",
      contact: "zach@email.com",
      availability: [1, 1, 0, 1, 1, 0],
      status: "AVAILABLE",
    },
    {
      name: "Shane Cordero",
      contact: "shane@email.com",
      availability: [1, 0, 0, 1, 0, 0],
      status: "AVAILABLE",
    },
    {
      name: "Veral Sanda",
      contact: "veral@email.com",
      availability: [1, 0, 1, 0, 1, 0],
      status: "UNAVAILABLE",
    },
    {
      name: "Kendall Dela",
      contact: "kendall@email.com",
      availability: [1, 1, 1, 1, 1, 1],
      status: "FULLY BOOKED",
    },
  ];

  const filtered = dentists
    .filter((d) =>
      d.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : a.status.localeCompare(b.status)
    );

  return (
    <div>
      {/* Page header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-[#2A1846]">
          Dentists
        </h2>

        <Button>
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-end gap-3 mb-4">
        <Input
          placeholder="Search Dentist"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-[360px]"
        />

        <Select
          label="Sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-[180px]"
        >
          <option value="name">Name</option>
          <option value="status">Status</option>
        </Select>
      </div>

      {/* Table */}
      <Card>
        <CardBody className="pt-5">
          <div className="overflow-auto rounded-2xl border border-[#E3D8FA] bg-white/60">
            <table className="min-w-[900px] w-full text-sm">
              <thead className="text-xs text-[#5B4B74]">
                <tr className="border-b border-[#E3D8FA]">
                  <th className="text-left px-4 py-3">NAME</th>
                  <th className="text-left px-4 py-3">CONTACT</th>
                  <th className="text-left px-4 py-3">AVAILABILITY</th>
                  <th className="text-left px-4 py-3">STATUS</th>
                  <th className="text-left px-4 py-3">ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((d) => (
                  <tr
                    key={d.name}
                    className="border-b last:border-b-0 border-[#EDE6FA]"
                  >
                    <td className="px-4 py-3 font-medium text-[#2A1846]">
                      {d.name}
                    </td>
                    <td className="px-4 py-3 text-[#5B4B74]">
                      {d.contact}
                    </td>
                    <td className="px-4 py-3">
                      <AvailabilityDots dots={d.availability} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusPill status={d.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="secondary"
                          className="px-3 py-2"
                        >
                          Edit
                        </Button>
                        <Button
                          variant="danger"
                          className="px-3 py-2"
                        >
                          Remove
                        </Button>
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

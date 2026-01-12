// src/pages/patient/bookingAppt.jsx
import React, { useState } from "react";
import { Card, CardHeader, CardBody } from "../../components/Card";
import { Button, Input, Select, Textarea } from "../../components/Controls";
import CalendarMock from "../../components/CalendarMock";

export default function BookingAppt() {
  const [procedure, setProcedure] = useState("");
  const [dentist, setDentist] = useState("");
  const [date, setDate] = useState("2025-08-07");
  const [notes, setNotes] = useState("");

  return (
    <div>
      {/* Page title */}
      <h2 className="text-2xl font-semibold text-[#2A1846] mb-4">
        Book an Appointment
      </h2>

      {/* Patient info bar (matches screenshot) */}
      <div className="rounded-2xl bg-[#EDE6FA] border border-[#E3D8FA] px-5 py-3 mb-4">
        <div className="text-sm font-semibold text-[#2A1846]">
          DEL ROSARIO, ALIAH S.
        </div>
        <div className="text-xs text-[#5B4B74]">
          2023-00041-0
        </div>
      </div>

      {/* Appointment form card */}
      <Card>
        <CardHeader title="Appointment Form" />
        <CardBody>
          <div className="grid md:grid-cols-2 gap-4">
            <Select
              label="Procedure"
              value={procedure}
              onChange={(e) => setProcedure(e.target.value)}
            >
              <option value="">Select Procedure</option>
              <option>Extraction</option>
              <option>Cleaning</option>
              <option>Root Canal</option>
              <option>Whitening</option>
            </Select>

            <Select
              label="Dentist"
              value={dentist}
              onChange={(e) => setDentist(e.target.value)}
            >
              <option value="">Select Dentist</option>
              <option>Ms. Julianne Smith, DMD</option>
              <option>Dr. Maria Santos, DMD</option>
              <option>Dr. Kevin Patel, DDS</option>
            </Select>

            <Input
              label="Appointment Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <Textarea
              label="Notes/Concerns"
              placeholder="Value"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {/* Calendar (UI only, matches screenshot look) */}
          <div className="mt-5">
            <CalendarMock />
          </div>

          {/* Footer actions */}
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-[#5B4B74]">
              Total:{" "}
              <span className="font-semibold text-[#2A1846]">
                1,285.00
              </span>
            </div>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={() => alert("Cancel (UI only)")}
              >
                Cancel
              </Button>
              <Button
                onClick={() =>
                  alert("Submit Appointment Request (UI only)")
                }
              >
                Submit Appointment Request
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

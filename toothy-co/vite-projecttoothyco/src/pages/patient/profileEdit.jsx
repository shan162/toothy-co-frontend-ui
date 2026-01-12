import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardBody } from "../../components/ui/Card";
import { Button, Input } from "../../components/ui/Controls";

export default function ProfileEditPage() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    username: "username",
    email: "email@email.com",
    fullName: "Value",
    phone: "Value",
    address: "Value",
    dob: "",
    password: "Value",
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl font-semibold text-[#2A1846]">My Profile</div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => nav("/patient/profile")}>Cancel</Button>
          <Button onClick={() => { alert("Saved (UI only)"); nav("/patient/profile"); }}>Save Changes</Button>
        </div>
      </div>

      <Card>
        <CardBody className="pt-5">
          <div className="rounded-2xl bg-[#E6DDF8] border border-[#E3D8FA] p-4">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-[#D8C6F4]" />
              <div className="flex-1">
                <div className="grid md:grid-cols-2 gap-3">
                  <Input
                    label="Username"
                    value={form.username}
                    onChange={(e) => setForm((s) => ({ ...s, username: e.target.value }))}
                  />
                  <Input
                    label="Email"
                    value={form.email}
                    onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 grid md:grid-cols-2 gap-4">
              <Input label="Full Name" value={form.fullName} onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))} />
              <Input label="Phone Number" value={form.phone} onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))} />
              <Input label="Address" value={form.address} onChange={(e) => setForm((s) => ({ ...s, address: e.target.value }))} />
              <Input label="Date of Birth" type="date" value={form.dob} onChange={(e) => setForm((s) => ({ ...s, dob: e.target.value }))} />
              <Input label="Password" type="password" value={form.password} onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))} />
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

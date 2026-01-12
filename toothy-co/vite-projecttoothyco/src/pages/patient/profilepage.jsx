// src/pages/patient/profilepage.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardBody } from "../../components/Card";
import { Button } from "../../components/Controls";

export default function ProfilePage() {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-[#2A1846]">
          My Profile
        </h2>

        {/* Edit button -> profile page 2 */}
        <Link to="/patient/editprofile">
          <Button variant="secondary">Edit</Button>
        </Link>
      </div>

      <Card>
        <CardBody className="pt-5">
          <div className="rounded-2xl bg-[#E6DDF8] border border-[#E3D8FA] p-4">
            {/* Avatar + username */}
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-[#D8C6F4]" />
              <div>
                <div className="font-semibold text-[#2A1846]">
                  username
                </div>
                <div className="text-sm text-[#5B4B74]">
                  email@email.com
                </div>
              </div>
            </div>

            {/* Profile info rows */}
            <div className="mt-5 grid md:grid-cols-2 gap-4 text-sm">
              <div className="flex gap-3">
                <div className="w-28 font-medium text-[#2A1846]">
                  Full Name
                </div>
                <div className="text-[#5B4B74]">Value</div>
              </div>

              <div className="flex gap-3">
                <div className="w-28 font-medium text-[#2A1846]">
                  Phone Number
                </div>
                <div className="text-[#5B4B74]">Value</div>
              </div>

              <div className="flex gap-3">
                <div className="w-28 font-medium text-[#2A1846]">
                  Address
                </div>
                <div className="text-[#5B4B74]">Value</div>
              </div>

              <div className="flex gap-3">
                <div className="w-28 font-medium text-[#2A1846]">
                  Date of Birth
                </div>
                <div className="text-[#5B4B74]">Value</div>
              </div>

              <div className="flex gap-3">
                <div className="w-28 font-medium text-[#2A1846]">
                  Password
                </div>
                <div className="text-[#5B4B74]">Value</div>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

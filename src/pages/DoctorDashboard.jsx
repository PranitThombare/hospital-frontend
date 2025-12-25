import Logout from "../components/Logout";
import DoctorProfile from "../components/DoctorProfile";
import DoctorAppointments from "../components/DoctorAppointments";
import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

export default function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/doctors/me")
      .then(res => {
        setDoctor(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">

      {/* ================= NAVBAR ================= */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-teal-700 tracking-tight">
              Medi<span className="text-blue-600">Care</span> <span className="text-gray-400 font-light">| Doctor</span>
            </h1>

            <div className="flex items-center gap-4">
              {doctor && (
                <span className="hidden md:block text-sm text-gray-500">
                  Dr. <span className="font-semibold text-gray-800">{doctor.name}</span>
                </span>
              )}
              <Logout />
            </div>
          </div>
        </div>
      </nav>

      {/* ================= MAIN CONTENT ================= */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-pulse text-teal-600 font-semibold text-lg">
              Loading dashboard...
            </div>
          </div>
        ) : !doctor ? (
          <div className="text-center text-red-500 mt-10">Failed to load profile.</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* LEFT COLUMN: Profile Card (Takes 1/3 width on large screens) */}
            <div className="lg:col-span-1">
              <DoctorProfile profileData={doctor} />
            </div>

            {/* RIGHT COLUMN: Appointments (Takes 2/3 width on large screens) */}
            <div className="lg:col-span-2">
              <DoctorAppointments doctorId={doctor.id} />
            </div>

          </div>
        )}
      </main>
    </div>
  );
}
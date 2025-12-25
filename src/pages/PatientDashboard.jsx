import { useState, useEffect } from "react";
import api from "../api/axiosConfig";
import Logout from "../components/Logout";
import ProfileItem from "../components/ProfileItem";
import AllPatientAppointment from "../components/AllPatientAppointment";
import BookAppointment from "../components/BookAppointment";

export default function PatientDashboard() {

  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  // ✅ refresh trigger (increments when booking/cancel happens)
  const [refreshKey, setRefreshKey] = useState(0);

  // 🔹 Load patient profile ONCE
  useEffect(() => {
    api.get("/api/patients/me")
      .then((res) => setProfile(res.data))
      .catch((err) => {
        console.error(err);
        setError("Could not load profile");
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">

      {/* ================= NAVBAR ================= */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-blue-700 tracking-tight">
              Medi<span className="text-teal-500">Care</span> Portal
            </h1>

            <div className="flex items-center gap-4">
              {profile && (
                <span className="hidden md:block text-sm text-gray-500">
                  Welcome,{" "}
                  <span className="font-semibold text-gray-800">
                    {profile.name}
                  </span>
                </span>
              )}
              <Logout />
            </div>
          </div>
        </div>
      </nav>

      {/* ================= MAIN ================= */}
      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">

        {/* Error banner */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded shadow-sm">
            <p className="font-medium">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {!profile ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-pulse text-blue-600 font-semibold text-lg">
              Loading your dashboard...
            </div>
          </div>
        ) : (
          <>
            {/* ================= TOP GRID ================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

              {/* ---- Book Appointment ---- */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 flex flex-col">
                <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4">
                  <h2 className="text-white font-bold text-lg">
                    📅 Book Appointment
                  </h2>
                  <p className="text-blue-100 text-sm">
                    Schedule a visit with a doctor
                  </p>
                </div>

                <div className="p-6 flex-1">
                  {/* ✅ trigger refresh AFTER successful booking */}
                  <BookAppointment
                    onSuccess={() => setRefreshKey(prev => prev + 1)}
                  />
                </div>
              </div>

              {/* ---- Profile ---- */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 flex flex-col">
                <div className="bg-gradient-to-r from-teal-600 to-teal-500 px-6 py-4">
                  <h2 className="text-white font-bold text-lg">
                    👤 My Profile
                  </h2>
                  <p className="text-teal-100 text-sm">
                    Manage your personal information
                  </p>
                </div>

                <div className="p-8 flex-1 flex flex-col justify-center space-y-6">
                  <ProfileItem label="Full Name" value={profile.name} />
                  <ProfileItem label="Age" value={`${profile.age} years`} />
                  <ProfileItem label="Contact Number" value={profile.phone} />
                </div>
              </div>
            </div>

            {/* ================= APPOINTMENTS ================= */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="px-6 py-5 border-b bg-gray-50 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-700">
                  Appointment History
                </h3>
                <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-600 rounded-full">
                  Latest Updates
                </span>
              </div>

              <div className="p-6">
                {/* ✅ reload only when refreshKey changes */}
                <AllPatientAppointment
                  patientId={profile.id}
                  refreshKey={refreshKey}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

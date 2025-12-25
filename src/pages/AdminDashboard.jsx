import { useState } from "react";
import api from "../api/axiosConfig";
import Logout from "../components/Logout";

export default function AdminDashboard() {
  const [patient, setPatient] = useState(null);

  const fetchPatient = async () => {
    const id = prompt("Enter patient ID");
    if (!id) return;
    try {
      const res = await api.get(`/api/admin/patients/${id}`);
      setPatient(res.data);
    } catch { alert("Patient not found"); }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center border-b pb-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <Logout />
      </div>
      <button onClick={fetchPatient} className="bg-blue-600 text-white px-4 py-2 rounded mt-6">
        Find Patient by ID
      </button>
      {patient && (
        <pre className="mt-6 bg-gray-100 p-4 rounded overflow-auto">
          {JSON.stringify(patient, null, 2)}
        </pre>
      )}
    </div>
  );
}
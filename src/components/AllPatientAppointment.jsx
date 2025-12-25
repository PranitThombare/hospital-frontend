
import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

export default function PatientAppointments({ patientId, refreshKey }) {

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadAppointments = () => {
        if (!patientId) return;

        api.get(`/api/appointments/patient/${patientId}`)
            .then(res => {
                setAppointments(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError("Could not load appointments");
                setLoading(false);
            });
    };

    useEffect(() => {
        if (!patientId) return;
        loadAppointments();
    }, [patientId, refreshKey]); // 👈 reload when refreshKey changes

    // ❌ Cancel appointment
    const cancelAppointment = async (appointmentId) => {
        try {
            await api.put(`/api/appointments/${appointmentId}/cancel`);
            loadAppointments(); // reload only once
        } catch (err) {
            console.error(err);
            alert("Failed to cancel appointment");
        }
    };

    if (loading) return <p className="text-gray-500 mt-4">Loading appointments...</p>;
    if (error) return <p className="text-red-600 mt-4">{error}</p>;
    if (appointments.length === 0) return <p className="text-gray-500 mt-4">No appointments found.</p>;

    return (
        <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            {/* Card Header */}
            <div className="px-6 py-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    📅 Your Appointments
                </h2>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    {/* Table Head */}
                    <thead className="bg-gray-50 text-gray-500 uppercase font-semibold text-xs border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4">Doctor</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Time</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-center">Action</th>
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody className="divide-y divide-gray-100">
                        {appointments.map(app => (
                            <tr key={app.appointmentId} className="hover:bg-gray-50 transition duration-150">
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    {app.doctorName}
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    {app.date}
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    {app.time}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border
                                ${app.status === "CONFIRMED"
                                            ? "bg-green-100 text-green-700 border-green-200"
                                            : app.status === "CANCELLED"
                                                ? "bg-red-50 text-red-600 border-red-100"
                                                : "bg-yellow-50 text-yellow-700 border-yellow-100"
                                        }`}>
                                        {app.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    {app.status === "CANCELLED" ? (
                                        <span className="text-gray-400 text-xs italic font-medium">
                                            Cancelled
                                        </span>
                                    ) : (
                                        <button
                                            onClick={() => cancelAppointment(app.appointmentId)}
                                            className="bg-white border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 px-4 py-1.5 rounded-lg text-xs font-bold transition shadow-sm"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

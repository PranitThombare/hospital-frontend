import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

export default function DoctorAppointments({ doctorId }) {

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // 🔁 Centralized fetch logic
    const loadAppointments = () => {
        if (!doctorId) return;

        setLoading(true);
        api.get(`/api/appointments/doctor/${doctorId}`)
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

    // ❌ Cancel appointment
    const cancelAppointment = async (appointmentId) => {
        const confirm = window.confirm("Cancel this appointment?");
        if (!confirm) return;

        try {
            await api.put(`/api/appointments/${appointmentId}/status`, { status: "CANCELLED" });
            loadAppointments(); // refresh list
        } catch (err) {
            console.error(err);
            alert("Failed to cancel appointment");
        }
    };

    // ✅ Complete appointment
    const completeAppointment = async (appointmentId) => {
        // const confirm = window.confirm("Mark this appointment as completed?");
        if (!confirm) return;

        try {
            await api.put(`/api/appointments/${appointmentId}/status`, { status: "COMPLETED" });
            loadAppointments(); // refresh list
        } catch (err) {
            console.error(err);
            alert("Failed to complete appointment");
        }
    };


    // 🔹 Initial load
    useEffect(() => {
        loadAppointments();
    }, [doctorId]);

    // --- Helper for Status Colors ---
    const getStatusColor = (status) => {
        switch (status) {
            case "CONFIRMED": return "bg-green-100 text-green-700 border-green-200";
            case "CANCELLED": return "bg-red-50 text-red-600 border-red-100";
            case "COMPLETED": return "bg-blue-50 text-blue-700 border-blue-100";
            default: return "bg-yellow-50 text-yellow-700 border-yellow-100";
        }
    };

    if (loading) return (
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 flex justify-center">
            <p className="text-gray-500 animate-pulse">Syncing appointments...</p>
        </div>
    );

    if (error) return <p className="text-red-600 mt-4">{error}</p>;

    return (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">

            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <div>
                    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        🩺 Upcoming Appointments
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                        Manage your patient schedule
                    </p>
                </div>

                {/* ✅ RIGHT SIDE ACTIONS */}
                <div className="flex items-center gap-3">
                    <span className="bg-teal-100 text-teal-700 text-xs font-bold px-3 py-1 rounded-full">
                        {appointments.length} Total
                    </span>

                    {/* 🔄 Refresh Button */}
                    <button
                        onClick={loadAppointments}
                        className="text-sm px-3 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition"
                    >
                        🔄
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="overflow-x-auto">
                {appointments.length === 0 ? (
                    <div className="p-10 text-center flex flex-col items-center">
                        <div className="bg-gray-50 p-4 rounded-full mb-3">
                            <span className="text-2xl">📭</span>
                        </div>
                        <p className="text-gray-500 font-medium">
                            No appointments scheduled.
                        </p>
                        <p className="text-gray-400 text-sm">
                            You're all caught up for today!
                        </p>
                    </div>
                ) : (
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 uppercase font-semibold text-xs border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">Patient Name</th>
                                <th className="px-6 py-4">Date & Time</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {appointments.map((app) => (
                                <tr
                                    key={app.appointmentId}
                                    className="hover:bg-gray-50 transition duration-150"
                                >
                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        {app.patientName}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-gray-800">
                                                {app.date}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {app.time}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(app.status)}`}
                                        >
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex justify-center gap-3">
                                            <button
                                                onClick={() => cancelAppointment(app.appointmentId)}
                                                disabled={app.status === "CANCELLED" || app.status === "COMPLETED"}
                                                className={`px-3 py-1 text-xs font-semibold rounded-lg border
                ${app.status === "CANCELLED" || app.status === "COMPLETED"
                                                        ? "text-gray-400 border-gray-200 cursor-not-allowed"
                                                        : "text-red-600 border-red-200 hover:bg-red-50"
                                                    }`}
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={() => completeAppointment(app.appointmentId)}
                                                disabled={app.status !== "BOOKED"}
                                                className={`px-3 py-1 text-xs font-semibold rounded-lg border
                ${app.status !== "BOOKED"
                                                        ? "text-gray-400 border-gray-200 cursor-not-allowed"
                                                        : "text-green-600 border-green-200 hover:bg-green-50"
                                                    }`}
                                            >
                                                Complete
                                            </button>
                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

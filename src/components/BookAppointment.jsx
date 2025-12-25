import { useState, useEffect } from "react";
import api from "../api/axiosConfig";

export default function BookAppointment({ onSuccess }) {
    // --- STATE ---
    const [form, setForm] = useState({
        doctorId: "",
        date: "",
        time: ""
    });

    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Modals State
    const [showDateModal, setShowDateModal] = useState(false);
    const [showTimeModal, setShowTimeModal] = useState(false);

    // Calendar Navigation State
    const [currentDate, setCurrentDate] = useState(new Date());

    // --- 1. FETCH DOCTORS ---
    useEffect(() => {
        api.get("/api/appointments/available-doctors")
            .then((res) => setDoctors(res.data))
            .catch(() => setError("Failed to load doctors"));
    }, []);

    // --- LOGIC: TIME SLOTS ---
    const generateTimeSlots = () => {
        const slots = [];
        for (let hour = 10; hour < 18; hour++) {
            slots.push({ value: `${hour}:00`, label: `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? "PM" : "AM"}` });
            slots.push({ value: `${hour}:30`, label: `${hour > 12 ? hour - 12 : hour}:30 ${hour >= 12 ? "PM" : "AM"}` });
        }
        return slots;
    };
    const timeSlots = generateTimeSlots();

    // --- LOGIC: CALENDAR ---
    const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

    const handlePrevMonth = () => {
        const today = new Date();
        const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
        if (newDate.getMonth() < today.getMonth() && newDate.getFullYear() === today.getFullYear()) return;
        setCurrentDate(newDate);
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const selectDate = (day) => {
        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, "0");
        const d = String(day).padStart(2, "0");
        setForm((prev) => ({ ...prev, date: `${year}-${month}-${d}` }));
        setShowDateModal(false);
    };

    const selectTime = (timeValue) => {
        setForm((prev) => ({ ...prev, time: timeValue }));
        setShowTimeModal(false);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // --- SUBMIT ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (!form.doctorId || !form.date || !form.time) {
            setError("⚠️ Please complete all fields.");
            return;
        }

        setLoading(true);
        try {
            await api.post("/api/appointments/book", form);
            if (onSuccess) onSuccess();
            setMessage("Appointment booked successfully ✅");
            setForm({ doctorId: "", date: "", time: "" });
        } catch (err) {
            console.error(err);
            setError("Failed to book appointment.");
        } finally {
            setLoading(false);
        }
    };

    // --- RENDER HELPERS ---

    // 1. Calendar Modal Content
    const renderCalendarModal = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const days = [];
        for (let i = 0; i < firstDay; i++) days.push(<div key={`empty-${i}`} />);

        for (let day = 1; day <= daysInMonth; day++) {
            const dateToCheck = new Date(year, month, day);
            const isPast = dateToCheck < today;
            const isSelected = form.date === `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

            days.push(
                <button
                    key={day}
                    type="button"
                    onClick={() => !isPast && selectDate(day)}
                    disabled={isPast}
                    className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-medium transition-all
            ${isSelected ? "bg-blue-600 text-white shadow-lg" : isPast ? "text-gray-300 cursor-not-allowed" : "text-gray-700 hover:bg-blue-100"}`}
                >
                    {day}
                </button>
            );
        }

        return (
            // 🔹 CHANGE: backdrop-blur-md creates the blurry glass effect
            <div className="fixed inset-0 z-50 flex justify-center items-center p-4 backdrop-blur-md bg-black/20">
                <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm animate-fade-in-up border border-gray-100">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800">Select Date</h3>
                        <button onClick={() => setShowDateModal(false)} className="text-gray-400 hover:text-red-500 font-bold p-2">
                            ✕
                        </button>
                    </div>

                    {/* Calendar Controls */}
                    <div className="flex justify-between items-center mb-4 bg-gray-50 p-2 rounded-lg">
                        <button onClick={handlePrevMonth} className="p-1 hover:bg-white rounded shadow-sm">◀</button>
                        <span className="font-semibold text-gray-700">{currentDate.toLocaleString('default', { month: 'long' })} {year}</span>
                        <button onClick={handleNextMonth} className="p-1 hover:bg-white rounded shadow-sm">▶</button>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-7 text-center text-xs font-bold text-gray-400 mb-2">
                        <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
                    </div>
                    <div className="grid grid-cols-7 gap-1 place-items-center">
                        {days}
                    </div>
                </div>
            </div>
        );
    };

    // 2. Time Modal Content
    const renderTimeModal = () => (
        // 🔹 CHANGE: backdrop-blur-md creates the blurry glass effect
        <div className="fixed inset-0 z-50 flex justify-center items-center p-4 backdrop-blur-md bg-black/20">
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm animate-fade-in-up border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-800">Select Time</h3>
                    <button onClick={() => setShowTimeModal(false)} className="text-gray-400 hover:text-red-500 font-bold p-2">✕</button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                    {timeSlots.map((slot) => (
                        <button
                            key={slot.value}
                            type="button"
                            onClick={() => selectTime(slot.value)}
                            className={`py-2 px-1 text-xs font-semibold rounded-lg border transition-all
                ${form.time === slot.value ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700 hover:bg-blue-50"}`}
                        >
                            {slot.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );

    // --- MAIN RENDER ---
    return (
        <div className="h-full flex flex-col relative">
            {/* Popups */}
            {showDateModal && renderCalendarModal()}
            {showTimeModal && renderTimeModal()}

            {/* Messages */}
            {message && <div className="mb-4 p-3 bg-green-50 text-green-700 text-sm rounded-md">{message}</div>}
            {error && <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-md">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6 h-full flex flex-col justify-between">

                <div className="space-y-5">
                    {/* 1. Doctor */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Select Specialist</label>
                        <div className="relative">
                            <select
                                name="doctorId"
                                value={form.doctorId}
                                onChange={handleChange}
                                className="appearance-none block w-full bg-blue-50 text-blue-900 border border-transparent rounded-full py-3 px-6 pr-10 leading-tight focus:outline-none focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-200 transition-all duration-200 cursor-pointer font-medium"
                            >
                                <option value="">-- Choose Specialist --</option>
                                {doctors.map(doc => <option key={doc.id} value={doc.id}>{doc.name}</option>)}
                            </select>

                            {/* Chevron Icon */}
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-blue-600">
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
                            </div>
                        </div>
                    </div>

                    {/* 2. Compact Date & Time Inputs */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Date Trigger */}
                        <div onClick={() => setShowDateModal(true)} className="cursor-pointer">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Date</label>
                            <div className={`w-full rounded-xl border px-4 py-3 text-sm flex items-center justify-between transition-all
                  ${form.date ? "bg-blue-50 border-blue-200 text-blue-900" : "bg-gray-50 border-gray-300 text-gray-500"}`}>
                                <span>{form.date || "Select Date"}</span>
                                <span>📅</span>
                            </div>
                        </div>

                        {/* Time Trigger */}
                        <div onClick={() => setShowTimeModal(true)} className="cursor-pointer">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Time</label>
                            <div className={`w-full rounded-xl border px-4 py-3 text-sm flex items-center justify-between transition-all
                  ${form.time ? "bg-teal-50 border-teal-200 text-teal-900" : "bg-gray-50 border-gray-300 text-gray-500"}`}>
                                <span>{form.time || "Select Time"}</span>
                                <span>⏰</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submit */}
                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white uppercase tracking-wide transition-all 
              ${loading ? "bg-gray-400" : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg hover:-translate-y-0.5"}`}
                    >
                        {loading ? "Confirming..." : "Book Appointment"}
                    </button>
                </div>
            </form>
        </div>
    );
}
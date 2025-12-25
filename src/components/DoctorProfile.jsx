import ProfileItem from "./ProfileItem";

export default function DoctorProfile({ profileData }) {
    // If parent passes data, use it; otherwise handle loading/null locally if needed.
    // Ideally, the Dashboard fetches it once.

    if (!profileData) return null;

    return (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden sticky top-24">

            {/* Header / Avatar Area */}
            <div className="bg-gradient-to-br from-teal-600 to-teal-800 px-6 py-8 text-center">
                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-white text-teal-700 text-3xl font-bold shadow-md border-4 border-teal-200 mb-3">
                    👨‍⚕️
                </div>
                <h2 className="text-white font-bold text-xl">Dr. {profileData.name}</h2>
                <span className="inline-block mt-2 px-3 py-1 bg-teal-900 bg-opacity-30 rounded-full text-teal-50 text-xs font-semibold uppercase tracking-wide">
                    {profileData.specialization || "General Physician"}
                </span>
            </div>

            {/* Details Body */}
            <div className="p-6 space-y-6">
                <div className="space-y-4">
                    <ProfileItem label="Medical ID" value={`DOC-${profileData.id}`} />
                    <ProfileItem label="Email" value={profileData.email || "N/A"} />
                    <ProfileItem label="Status" value="Active ✅" />
                </div>

                <div className="pt-4 border-t border-gray-100">
                    <button className="w-full py-2 px-4 bg-gray-50 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
                        Edit Profile Details
                    </button>
                </div>
            </div>
        </div>
    );
}
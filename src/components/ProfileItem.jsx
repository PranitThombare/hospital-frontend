export default function ProfileItem({ label, value }) {
    return (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 bg-white border border-gray-100 rounded-2xl mb-3 shadow-sm hover:border-indigo-200 transition-colors">
            <div className="flex items-center space-x-3">
                <div className="w-1.5 h-6 bg-indigo-500 rounded-full"></div>
                <span className="font-bold text-gray-700">{label}</span>
            </div>
            <span className="mt-1 sm:mt-0 text-gray-500 font-normal">
                {value}
            </span>
        </div>
    );
}
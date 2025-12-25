import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-gray-800 hover:bg-black text-white px-4 py-2 rounded transition"
    >
      Logout
    </button>
  );
}
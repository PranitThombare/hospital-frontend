import { Link } from "react-router-dom";
import { useState } from "react";

export default function RegisterFormDoctor({ title, submit, setForm }) {

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Validate password match before submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    setForm((prev) => {

      const nameRegex = /^[A-Za-z\s]+$/;
       if (!nameRegex.test(prev.name)) {
      setError("Name should contain only letters (no numbers or special characters)");
      return prev;
    }
    
      if (prev.password !== prev.confirmPassword) {
        setError("Password and Confirm Password must be the same");
        return prev;
      }

      submit(e); // ✅ proceed
      return prev;
    });
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 w-96 shadow-lg rounded-lg">

        <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>

        {error && (
          <p className="mb-3 text-sm text-red-600 text-center">{error}</p>
        )}

        <input
          name="name"
          className="w-full mb-3 p-3 border rounded"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <input
          name="email"
          className="w-full mb-3 p-3 border rounded"
          placeholder="Email"
          type="email"
          onChange={handleChange}
          required
        />

        <input
          name="specialization"
          className="w-full mb-3 p-3 border rounded"
          placeholder="Specialization"
          type="text"
          onChange={handleChange}
          required
        />

        <input
          name="experience"
          className="w-full mb-3 p-3 border rounded"
          placeholder="Experience (years)"
          type="number"
          onChange={handleChange}
          required
        />

        {/* 🔐 PASSWORD WITH EYE */}
        <div className="relative mb-4">
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            className="w-full p-3 border rounded pr-10"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        {/* 🔐 CONFIRM PASSWORD WITH EYE */}
        <div className="relative mb-4">
          <input
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            className="w-full p-3 border rounded pr-10"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
          >
            {showConfirmPassword ? "🙈" : "👁️"}
          </button>
        </div>

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white w-full p-3 rounded font-semibold"
        >
          Register
        </button>

        <p className="mt-4 text-center text-sm">
          <Link to="/login" className="text-blue-600">
            Already have an account? Login
          </Link>
        </p>

      </form>
    </div>
  );
}

import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosConfig";
import { getUserInfo, getPayload } from "../utils/auth";
import "./Login.css";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { token, role } = getUserInfo();

    useEffect(() => {
        if (token && role) navigate(`/${role.toLowerCase()}`);
    }, [token, role, navigate]);

    async function handleLogin(e) {
        e.preventDefault();
        setError("");

        if (password.length <= 6) {
            setError("Password must be greater than 6 characters");
            return;
        }

        try {
            const res = await api.post("/api/auth/login", { email, password });

            // Logic preserved exactly as requested
            localStorage.setItem("token", res.data.token);
            const userRole = getPayload(res.data.token)?.role;
            navigate(`/${userRole.toLowerCase()}`);
        } catch {
            setError("Invalid credentials");
        }
    }

    return (
        <div className="login-container">
            <form onSubmit={handleLogin} className="login-card">

                {/* BRANDING HEADER */}
                <div className="brand-header">
                    <h1 className="brand-title">
                        Medi<span className="brand-highlight">Care</span> Portal
                    </h1>
                    <p className="brand-subtitle">Access your health dashboard</p>
                </div>

                <div className="input-wrapper">
                    <input
                        className="input-group"
                        placeholder="Email Address"
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="input-wrapper">
                    <input
                        className="input-group"
                        type="password"
                        placeholder="Password"
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button className="login-btn">Sign In</button>

                {/* Error Pop-up */}
                {error && (
                    <div className="error-popup">
                        ⚠️ {error}
                    </div>
                )}

                <div className="divider">
                    <span>or register as</span>
                </div>

                <div className="links-container">
                    <Link to="/register/patient" className="custom-link patient-link">Patient</Link>
                    <Link to="/register/doctor" className="custom-link doctor-link">Doctor</Link>
                </div>
            </form>
        </div>
    );
}
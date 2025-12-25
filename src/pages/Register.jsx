import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import RegisterFormPatient from "../components/RegisterFormPatient";
import RegisterFormDoctor from "../components/RegisterFormDoctor";

export function RegisterPatient() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/auth/register/patient", form);
      alert("Patient registered successfully!");
      navigate("/login");
    } catch { alert("Registration failed"); }
  };

  return <RegisterFormPatient title="Patient Registration" submit={submit} setForm={setForm} />;
}





export function RegisterDoctor() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/auth/register/doctor", form);
      alert("Doctor registered successfully!");
      navigate("/login");
    } catch { alert("Registration failed"); }
  };

  return <RegisterFormDoctor title="Doctor Registration" submit={submit} setForm={setForm} />;
}
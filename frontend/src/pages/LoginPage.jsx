import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "USER" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register") {
        await api.post("/auth/register", {
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role
        });
        // after successful register, fall back to login
        setMode("login");
      }

      if (mode === "login") {
        const res = await api.post("/auth/login", {
          email: form.email,
          password: form.password
        });
        login(res.data.user, res.data.token);

        if (res.data.user.role === "USER") {
          navigate("/user");
        } else if (res.data.user.role === "TRAINER") {
          navigate("/trainer");
        } else {
          navigate("/admin");
        }
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-main">
      <div className="card" style={{ maxWidth: 420, margin: "2rem auto" }}>
        <h2 style={{ marginBottom: "0.5rem" }}>
          {mode === "login" ? "Log in to Lernevo" : "Create an account"}
        </h2>
        <p style={{ fontSize: "0.85rem", opacity: 0.8, marginBottom: "1rem" }}>
          Use different roles (USER / TRAINER / ADMIN) to explore the platform.
        </p>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <>
              <div className="input-row">
                <label>Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex"
                  required={mode === "register"}
                />
              </div>
              <div className="input-row">
                <label>Role</label>
                <select name="role" value={form.role} onChange={handleChange}>
                  <option value="USER">USER (Client)</option>
                  <option value="TRAINER">TRAINER (Coach)</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
            </>
          )}
          <div className="input-row">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="input-row">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div style={{ color: "#f97373", fontSize: "0.8rem", marginBottom: "0.5rem" }}>
              {error}
            </div>
          )}

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: "100%" }}>
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Register & Continue"}
          </button>
        </form>

        <div style={{ marginTop: "0.75rem", fontSize: "0.8rem" }}>
          {mode === "login" ? (
            <>
              New here?{" "}
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setMode("register")}
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setMode("login")}
              >
                Back to login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
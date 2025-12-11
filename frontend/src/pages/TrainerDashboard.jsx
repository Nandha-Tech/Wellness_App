import React, { useEffect, useState } from "react";
import api from "../api";

function TrainerDashboard() {
  const [clients, setClients] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [selectedProgramId, setSelectedProgramId] = useState("");
  const [clientGoals, setClientGoals] = useState([]);


  const [newProgram, setNewProgram] = useState({
    name: "",
    description: "",
    level: "Beginner",
    durationMinutes: 30
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 
  const fetchClientsPrograms = async () => {
    try {
      const [usersRes, programsRes] = await Promise.all([
        api.get("/admin/mock-users"),
        api.get("/programs")
      ]);
      setClients(usersRes.data || []);
      setPrograms(programsRes.data || []);
    } catch (err) {
      console.error("fetchClientsPrograms error:", err);
      setError(err.response?.data?.message || "Failed to load clients/programs");
    }
  };

  useEffect(() => {
    fetchClientsPrograms().catch(console.error);
  }, []);

  const handleViewGoals = async (userId) => {
    try {
      setError("");
      setClientGoals([]);
      setSelectedClientId(userId);
      const res = await api.get(`/goals/user/${userId}`);
      setClientGoals(res.data || []);
    } catch (err) {
      console.error("handleViewGoals error:", err);
      setError(err.response?.data?.message || "Failed to load client goals");
    }
  };

  const handleCreateProgram = async (e) => {
    e.preventDefault();
    setError("");
    if (!newProgram.name.trim()) {
      setError("Program name is required");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/programs", {
        name: newProgram.name,
        description: newProgram.description,
        level: newProgram.level,
        durationMinutes: Number(newProgram.durationMinutes) || 30
      });
   
      await fetchClientsPrograms();
 
      setNewProgram({ name: "", description: "", level: "Beginner", durationMinutes: 30 });
      alert("Program created successfully");
    } catch (err) {
      console.error("Create program error:", err);
      setError(err.response?.data?.message || "Failed to create program");
    } finally {
      setLoading(false);
    }
  };

  const handleAssignProgram = async (e) => {
    e.preventDefault();
    setError("");
    if (!selectedClientId || !selectedProgramId) {
      setError("Please select both client and program");
      return;
    }

    try {
      setLoading(true);
      await api.post("/programs/assign", {
        userId: selectedClientId,
        programId: selectedProgramId
      });
 
      await fetchClientsPrograms();
 
      if (selectedClientId) {
        const res = await api.get(`/goals/user/${selectedClientId}`);
        setClientGoals(res.data || []);
      }
      alert("Program assigned to client.");
    } catch (err) {
      console.error("Assign program error:", err);
      setError(err.response?.data?.message || "Failed to assign program");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-main">
      <div className="layout-two-col">
        <div className="card">
          <h2>Your Clients</h2>
          {error && (
            <div style={{ color: "#f97373", marginBottom: "0.5rem" }}>{error}</div>
          )}
          <table className="table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Email</th>
                <th>Goals</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c._id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>
                    <button
                      className="btn btn-ghost"
                      onClick={() => handleViewGoals(c._id)}
                    >
                      View goals
                    </button>
                  </td>
                </tr>
              ))}
              {clients.length === 0 && (
                <tr>
                  <td colSpan={3} style={{ fontSize: "0.8rem", opacity: 0.8 }}>
                    No clients yet. Create a USER account using the login screen.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2>Create Program (Trainer)</h2>
          <form onSubmit={handleCreateProgram} style={{ marginBottom: "1rem" }}>
            <div className="input-row">
              <label>Program name</label>
              <input
                name="name"
                value={newProgram.name}
                onChange={(e) => setNewProgram({ ...newProgram, name: e.target.value })}
                placeholder="e.g. 30-day Fitness Kickstart"
                required
              />
            </div>

            <div className="input-row">
              <label>Description (optional)</label>
              <textarea
                name="description"
                value={newProgram.description}
                onChange={(e) =>
                  setNewProgram({ ...newProgram, description: e.target.value })
                }
                placeholder="Short summary"
                rows={2}
              />
            </div>

            <div className="input-row" style={{ display: "flex", gap: "0.5rem" }}>
              <div style={{ flex: 1 }}>
                <label>Level</label>
                <select
                  value={newProgram.level}
                  onChange={(e) => setNewProgram({ ...newProgram, level: e.target.value })}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>

              <div style={{ width: 120 }}>
                <label>Duration (mins)</label>
                <input
                  type="number"
                  min="5"
                  value={newProgram.durationMinutes}
                  onChange={(e) =>
                    setNewProgram({ ...newProgram, durationMinutes: e.target.value })
                  }
                />
              </div>
            </div>

            <div style={{ marginTop: "0.5rem" }}>
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create Program"}
              </button>
            </div>
          </form>

          <hr style={{ border: "none", borderTop: "1px solid #111827", margin: "1rem 0" }} />

          <h2>Assign Program to Client</h2>
          <form onSubmit={handleAssignProgram}>
            <div className="input-row">
              <label>Select client</label>
              <select
                value={selectedClientId}
                onChange={(e) => setSelectedClientId(e.target.value)}
              >
                <option value="">-- choose --</option>
                {clients.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} ({c.email})
                  </option>
                ))}
              </select>
            </div>
            <div className="input-row">
              <label>Select program</label>
              <select
                value={selectedProgramId}
                onChange={(e) => setSelectedProgramId(e.target.value)}
              >
                <option value="">-- choose --</option>
                {programs.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ marginTop: "0.5rem" }}>
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? "Assigning..." : "Assign Program"}
              </button>
            </div>
          </form>

          <div style={{ marginTop: "1rem" }}>
            <h3 style={{ marginBottom: "0.5rem" }}>Selected client's goals</h3>
            <ul style={{ fontSize: "0.85rem" }}>
              {clientGoals.map((g) => (
                <li key={g._id}>
                  {g.title} – {g.progress}% ({g.status})
                </li>
              ))}
              {selectedClientId && clientGoals.length === 0 && (
                <li style={{ opacity: 0.8 }}>No goals yet for this client.</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrainerDashboard;

import React, { useEffect, useState } from "react";
import api from "../api";

function UserDashboard() {
  const [programs, setPrograms] = useState([]);
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState("");

  const fetchData = async () => {
    const [progRes, goalsRes] = await Promise.all([
      api.get("/programs/my"),
      api.get("/goals/my")
    ]);
    setPrograms(progRes.data);
    setGoals(goalsRes.data);
  };

  useEffect(() => {
    fetchData().catch(console.error);
  }, []);

  const handleCreateGoal = async (e) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    await api.post("/goals", { title: newGoal });
    setNewGoal("");
    fetchData().catch(console.error);
  };

  const handleUpdateGoal = async (id, updates) => {
    await api.patch(`/goals/${id}`, updates);
    fetchData().catch(console.error);
  };

  const renderStatusChip = (goal) => {
    if (goal.status === "COMPLETE") {
      return <span className="chip success">Complete</span>;
    }
    if (goal.status === "IN_PROGRESS") {
      return <span className="chip pending">In Progress</span>;
    }
    return <span className="chip todo">To Do</span>;
  };

  return (
    <div className="app-main">
      <div className="layout-two-col">
        <div className="card">
          <h2>Your Programs</h2>
          {programs.length === 0 && (
            <p style={{ fontSize: "0.85rem", opacity: 0.8 }}>
              No programs assigned yet. Once a trainer assigns one, it will show up here.
            </p>
          )}
          <div className="stack">
            {programs.map((p) => (
              <div key={p._id} style={{ borderBottom: "1px solid #111827", paddingBottom: "0.5rem" }}>
                <div style={{ fontWeight: 500 }}>{p.name}</div>
                <div style={{ fontSize: "0.8rem", opacity: 0.85 }}>{p.description}</div>
                <div style={{ marginTop: "0.25rem", fontSize: "0.75rem" }}>
                  <span className="badge">Level: {p.level}</span>{" "}
                  <span className="badge">Duration: {p.durationMinutes} mins</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>Your Goals</h2>
          <form onSubmit={handleCreateGoal} style={{ marginBottom: "0.75rem" }}>
            <div className="input-row">
              <label>Create a new goal</label>
              <input
                placeholder="e.g. Walk 8,000 steps daily"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" type="submit">
              Add Goal
            </button>
          </form>

          <table className="table">
            <thead>
              <tr>
                <th>Goal</th>
                <th>Progress</th>
                <th>Status</th>
                <th>Quick Update</th>
              </tr>
            </thead>
            <tbody>
              {goals.map((g) => (
                <tr key={g._id}>
                  <td>{g.title}</td>
                  <td>{g.progress}%</td>
                  <td>{renderStatusChip(g)}</td>
                  <td>
                    <button
                      className="btn btn-ghost"
                      onClick={() => handleUpdateGoal(g._id, { status: "IN_PROGRESS" })}
                    >
                      In Progress
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => handleUpdateGoal(g._id, { status: "COMPLETE", progress: 100 })}
                    >
                      Mark Done
                    </button>
                  </td>
                </tr>
              ))}
              {goals.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ fontSize: "0.8rem", opacity: 0.8 }}>
                    No goals yet. Start by creating one above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
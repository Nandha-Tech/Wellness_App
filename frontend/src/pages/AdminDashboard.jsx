import React, { useEffect, useState } from "react";
import api from "../api";

function AdminDashboard() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    api.get("/admin/metrics")
      .then((res) => setMetrics(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="app-main">
      <div className="card">
        <h2>Admin Metrics</h2>
        {!metrics && <p>Loading metrics...</p>}
        {metrics && (
          <div className="row">
            <div className="card" style={{ flex: 1 }}>
              <h3>Users</h3>
              <p>Total Users: {metrics.totalUsers}</p>
              <p>Total Trainers: {metrics.totalTrainers}</p>
            </div>
            <div className="card" style={{ flex: 1 }}>
              <h3>Programs</h3>
              <p>Total Programs: {metrics.totalPrograms}</p>
            </div>
            <div className="card" style={{ flex: 1 }}>
              <h3>Engagement</h3>
              <p>Total Messages: {metrics.totalMessages}</p>
              <p>Completed Goals: {metrics.totalCompletedGoals}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
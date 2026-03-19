import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Dashboard</h2>

      <button onClick={() => navigate("/jobs")}>
        View Jobs
      </button>
    </div>
  );
}

export default Dashboard;
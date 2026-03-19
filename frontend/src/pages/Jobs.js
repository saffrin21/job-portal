import { useState } from "react";

function Jobs() {
  const [jobs] = useState([
    { id: 1, title: "Frontend Developer", description: "React Developer" },
    { id: 2, title: "Backend Developer", description: "Java Developer" }
  ]);

  return (
    <div className="container">
      <h2>Jobs</h2>

      {jobs.map((job) => (
        <div key={job.id} style={{border:"1px solid #ddd", padding:"10px", margin:"10px 0"}}>
          <h3>{job.title}</h3>
          <p>{job.description}</p>
          <button>Apply</button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;
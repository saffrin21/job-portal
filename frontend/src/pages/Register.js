import { useState } from "react";

function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "candidate"
  });

  return (
    <div className="container">
      <h2>Register</h2>

      <input placeholder="Name"
        onChange={(e) => setData({...data, name:e.target.value})}
      />

      <input placeholder="Email"
        onChange={(e) => setData({...data, email:e.target.value})}
      />

      <input type="password" placeholder="Password"
        onChange={(e) => setData({...data, password:e.target.value})}
      />

      <select onChange={(e) => setData({...data, role:e.target.value})}>
        <option value="candidate">Candidate</option>
        <option value="recruiter">Recruiter</option>
      </select>

      <button>Register</button>
    </div>
  );
}

export default Register;
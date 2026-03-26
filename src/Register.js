import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:2020/register", user);
    alert("Registered Successfully");
    navigate("/");
  };

  return (
    <form onSubmit={handleRegister}>
      <h2>Register</h2>

      <input placeholder="Name"
        onChange={e => setUser({ ...user, name: e.target.value })} />

      <input placeholder="Email"
        onChange={e => setUser({ ...user, email: e.target.value })} />

      <input type="password" placeholder="Password"
        onChange={e => setUser({ ...user, password: e.target.value })} />

      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
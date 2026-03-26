import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const id = localStorage.getItem("userId");

    if (!id) {
      navigate("/");
      return; // ✅ good practice
    }

    axios.get(`http://localhost:2020/user/${id}`)
      .then(res => setUser(res.data));
  }, [navigate]); // ✅ FIXED

  return (
    <>
      <Navbar />
      <h2>Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </>
  );
}

export default Profile;
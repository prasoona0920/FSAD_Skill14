import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("userId")) {
      navigate("/");
    }
  }, [navigate]); // ✅ FIXED

  return (
    <>
      <Navbar />
      <h1>Welcome Home 🎉</h1>
    </>
  );
}

export default Home;
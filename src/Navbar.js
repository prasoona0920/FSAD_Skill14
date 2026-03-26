import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      <Link to="/home">Home</Link> | 
      <Link to="/profile">Profile</Link> | 
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Navbar;
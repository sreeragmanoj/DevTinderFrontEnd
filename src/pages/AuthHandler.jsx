import {useEffect} from "react";
import { useNavigate, useLocation } from "react-router-dom";


function AuthHandler() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const token = query.get("token");

    if (token) {
      localStorage.setItem("token", token);
      navigate("/home");
    }
  }, [location, navigate]);

  return <div>Loading...</div>;
}

export default AuthHandler
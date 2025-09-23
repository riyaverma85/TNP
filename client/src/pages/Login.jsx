
import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      setUser(data.user);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <form onSubmit={handleLogin} className="bg-white p-6 shadow rounded w-80">
        <h2 className="text-lg font-bold mb-4">Login</h2>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} onChange={(e) => setEmail(e.target.value)} 
          className="border p-2 w-full mb-3" 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} onChange={(e) => setPassword(e.target.value)} 
          className="border p-2 w-full mb-3" 
        />
        <button className="bg-blue-600 text-white px-4 py-2 w-full">Login</button>
      </form>
    </div>
  );
};

export default Login;

import { useState, useContext } from "react";
import API from "../utils/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post("/auth/login", form);
    login(res.data);
    navigate("/dashboard");
  };

  return (
    <div className="flex h-[90vh] bg-gradient-to-r from-[#1F2A24] via-[#5B7768] to-[#DAE3D7]">
      {/* Left Image - Hidden on Mobile */}
      <div className="hidden md:flex w-1/2 items-center justify-center p-3">
        <img
          src="https://png.pngtree.com/png-clipart/20230815/original/pngtree-quiz-banner-in-pop-art-style-picture-image_7953284.png"
          alt="Education"
          className="w-full h-[80%]"
        />
      </div>

      {/* Right Side Form */}
      <div className="flex w-full md:w-1/2 justify-center items-center p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-[#CDD5AE] p-6 sm:p-8 md:p-10 shadow-lg space-y-4 rounded-xl w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-center">Login</h2>

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-2xl outline-none bg-[#D0E3FF] focus:ring-2 focus:ring-blue-400 transition"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-2xl outline-none bg-[#D0E3FF] focus:ring-2 focus:ring-blue-400 transition"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="bg-blue-600 text-white w-full py-3 rounded-2xl hover:bg-blue-700 transition duration-300 cursor-pointer">
            Login
          </button>

          <p className="text-center text-sm mt-2">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-blue-900 font-semibold hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

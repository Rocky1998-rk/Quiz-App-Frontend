import { useState } from "react";
import API from "../utils/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/auth/register", form);
    navigate("/login");
  };

  return (
    <div className="h-[90vh] flex items-center justify-center bg-gradient-to-r from-[#402E2A] via-[#947C70] to-[#EDE3DB] p-4">
      {/* <div className="flex flex-col md:flex-row items-center justify-center max-w-4xl w-full bg-white/20 rounded-xl shadow-lg overflow-hidden"> */}
        
        {/* Left Side - Image (hide on mobile) */}
        <div className="hidden md:flex h-[96%] w-1/2 items-center justify-center p-3 ">
          <img
            src="https://png.pngtree.com/png-clipart/20230913/original/pngtree-coding-clipart-cartoon-character-computer-gamer-in-the-office-vector-png-image_11070344.png"
            alt="Education"
            className="w-[100%] h-[100%]"
          />
        </div>

        {/* Right Side - Register Form */}
        <div className="w-full md:w-1/2 flex justify-center items-center p-6">
          <form
            onSubmit={handleSubmit}
            className="bg-[#ffffff54] p-6 sm:p-8 md:p-10 shadow-lg space-y-2.5 rounded-xl w-full max-w-md"
          >
            <h2 className="text-2xl font-bold text-center text-blue-950">Register</h2>

            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 rounded-2xl outline-none bg-[#D0E3FF] focus:ring-2 focus:ring-blue-400 transition"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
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

            {/* <select
              className="w-full px-3 py-3 rounded-2xl outline-none bg-[#D0E3FF] focus:ring-2 focus:ring-blue-400 transition"
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="">Select Role</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select> */}

            <button className="bg-green-600 text-white w-full py-3 rounded-2xl cursor-pointer hover:bg-green-700 transition duration-300">
              Register
            </button>

            <p className="text-center text-sm mt-2">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-900 font-semibold hover:underline">
                Login
              </Link>
            </p>
          </form>
        </div>
      {/* </div> */}
    </div>
  );
}

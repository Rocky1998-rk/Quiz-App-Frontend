import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FiMenu, FiX } from "react-icons/fi"; // hamburger icons

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#04045e] text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="font-bold text-lg">
          Quiz App
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-4 items-center">
          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/results">Results</Link>
              {user.role === "admin" && <Link to="/admin/create-quiz">Create Quiz</Link>}
              <Link to="/login"><button
                onClick={logout}
                className="bg-red-500 px-3 py-1 rounded cursor-pointer"
              >
                Logout
              </button></Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 flex flex-col space-y-2 bg-[#04045e] p-4 rounded">
          {!user ? (
            <>
              <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setIsOpen(false)}>Register</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>
              <Link to="/results" onClick={() => setIsOpen(false)}>Results</Link>
              {user.role === "admin" && (
                <Link to="/admin/create-quiz" onClick={() => setIsOpen(false)}>Create Quiz</Link>
              )}
              <Link to="/login"><button onClick={() => { logout(); setIsOpen(false); }} className="bg-red-500 px-3 py-1 rounded cursor-pointer"
>
                Logout
              </button></Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

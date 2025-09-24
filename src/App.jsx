import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import QuizAttempt from "./pages/QuizAttempt";
import Results from "./pages/Results";
import AdminCreateQuiz from "./pages/AdminCreateQuiz";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/quiz/:id" element={<QuizAttempt />} />
          <Route path="/results" element={<Results />} />
          <Route path="/admin/create-quiz" element={<AdminCreateQuiz />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

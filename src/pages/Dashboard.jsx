import { useEffect, useState } from "react";
import API from "../utils/api";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    const fetchQuizzes = async () => {
      const res = await API.get("/quizzes");
      setQuizzes(res.data);
    };
    fetchQuizzes();
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center p-6"
      style={{
        backgroundImage: "url('https://plus.unsplash.com/premium_photo-1719418812953-fcca92314ec0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"
      }}
    >
      <h2 className="text-3xl font-bold mb-8 text-white text-center drop-shadow-lg">
        Available Quizzes
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quizzes.map((quiz, idx) => (
          <motion.div
            key={quiz._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <h3 className="font-bold text-xl mb-4 text-white drop-shadow">{quiz.title}</h3>
            <Link
              to={`/quiz/${quiz._id}`}
              className="mt-2 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
            >
              Attempt Quiz
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

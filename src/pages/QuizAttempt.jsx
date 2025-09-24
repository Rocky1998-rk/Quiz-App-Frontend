import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../utils/api";
import { motion } from "framer-motion";

export default function QuizAttempt() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const navigate = useNavigate();



  useEffect(() => {
    const fetchQuiz = async () => {
      const res = await API.get(`/quizzes/${id}`);
      setQuiz(res.data);
      console.log(res.data);
      setAnswers(res.data.questions.map((q) => ({ questionId: q._id, selectedOption: null })));
    };
    fetchQuiz();
  }, [id]);



  const handleSubmit = async () => {
  const attempted = answers.filter((a) => a.selectedOption !== null);
  const skipped = answers.filter((a) => a.selectedOption === null);

  await API.post("/results/submit", { 
    quizId: id, 
    answers,
    attemptedCount: attempted.length,
    skippedCount: skipped.length
  });

  navigate("/results");
};


  return (
    <div
      className="min-h-screen bg-cover bg-center p-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1533134486753-c833f0ed4866?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      {quiz ? (
        <>
          <h2 className="text-3xl font-bold mb-8 text-white text-center drop-shadow-lg">
            {quiz.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quiz.questions.map((q, idx) => (
              <motion.div
                key={q._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }} 
                className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <p className="font-semibold text-white mb-4 drop-shadow">{q.question}</p>
                {q.options.map((opt, i) => (
                  <label key={i} className="block mb-2 text-white drop-shadow">
                    <input
                      type="radio"
                      name={`q-${idx}`}
                      className="mr-2 accent-blue-500"
                      checked={answers[idx]?.selectedOption === i}
                      onChange={() => {
                        const newAnswers = [...answers];
                        newAnswers[idx] = { questionId: q._id, selectedOption: i };
                        setAnswers(newAnswers);
                      }}
                    />
                    {opt}
                  </label>
                ))}
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button
              onClick={handleSubmit}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg transition-colors duration-300 cursor-pointer"
            >
              Submit Quiz
            </button>
          </div>
        </>
      ) : (
        <p className="text-white text-center text-xl mt-20">Loading...</p>
      )}
    </div>
  );
}

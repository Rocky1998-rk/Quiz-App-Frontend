import { useState } from "react";
import API from "../utils/api";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AdminCreateQuiz() {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([
    { question: "", options: ["", "", "", ""], correctAnswer: 0 }
  ]);
  const navigate = useNavigate();

  const addQuestion = () => {
    setQuestions([...questions, { question: "", options: ["", "", "", ""], correctAnswer: 0 }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/quizzes", { title, questions });
      alert("Quiz created successfully!");
      navigate("/dashboard");
    } catch (err) {
      alert("Failed to create quiz. Only admin can create quizzes.");
    }
  };

  return (
    <div
      className="min-h-screen p-6 bg-cover bg-center"
      style={{
        backgroundImage: "url('https://plus.unsplash.com/premium_photo-1700604012249-e2f3c5645695?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D')"
      }}
    >
      <h2 className="text-3xl font-bold mb-8 text-center text-white drop-shadow-lg">
        Create New Quiz
      </h2>

      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6">
        {/* Quiz Title */}
        <div>
          <label className="block font-semibold mb-2 text-white drop-shadow">Quiz Title:</label>
          <input
            type="text"
            className="w-full border border-white p-3 rounded-xl shadow-md text-white outline-none "
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Questions */}
        {questions.map((q, qIndex) => (
          <motion.div
            key={qIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: qIndex * 0.1 }}
            className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 shadow-lg space-y-4"
          >
            <label className="font-semibold text-white drop-shadow">Question {qIndex + 1}</label>
            <input
              type="text"
              className="w-full border border-white p-2 rounded text-white outline-none"
              value={q.question}
              onChange={(e) => {
                const newQs = [...questions];
                newQs[qIndex].question = e.target.value;
                setQuestions(newQs);
              }}
              required
            />

            {/* Options */}
            {q.options.map((opt, i) => (
              <div key={i} className="flex items-center space-x-2">
                <input
                  type="text"
                  className="flex-1 border border-white text-white p-2 rounded outline-none  "
                  value={opt}
                  onChange={(e) => {
                    const newQs = [...questions];
                    newQs[qIndex].options[i] = e.target.value;
                    setQuestions(newQs);
                  }}
                  required
                />
                <input
                  type="radio" 
                  name={`correct-${qIndex}`}
                  checked={q.correctAnswer === i}
                  onChange={() => {
                    const newQs = [...questions];
                    newQs[qIndex].correctAnswer = i;
                    setQuestions(newQs);
                  }}
                  className="accent-blue-500 cursor-pointer"
                />
                <span className="text-white drop-shadow ">Correct</span>
              </div>
            ))}
          </motion.div>
        ))}

        {/* Add new question button */}
        <button
          type="button"
          onClick={addQuestion}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2  cursor-pointer rounded-xl shadow transition-colors duration-300"
        >
          + Add Question
        </button>

        {/* Submit Quiz */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl shadow-lg transition-colors duration-300 cursor-pointer"
          >
            Save Quiz
          </button>
        </div>
      </form>
    </div>
  );
}
